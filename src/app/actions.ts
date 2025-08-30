'use server';

import { promises as fs } from 'fs';
import path from 'path';
import os from 'os';
import { exec as execCallback, spawn } from 'child_process';
import util from 'util';
import { explainCompilationError } from '@/ai/flows/explain-compilation-errors';

const exec = util.promisify(execCallback);
const EXECUTION_TIMEOUT = 10000; // 10 seconds

type RunResult = {
  output?: string;
  error?: string;
  explanation?: string;
};

export async function runJavaCode(
  code: string,
  input: string
): Promise<RunResult> {
  if (!code.trim()) {
    return { error: 'No code received. Please enter some Java code to run.' };
  }

  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'java-compiler-'));
  const filePath = path.join(tempDir, 'Main.java');

  try {
    await fs.writeFile(filePath, code);

    // Compile the code
    try {
      // The -d flag tells javac where to put the compiled .class files.
      // We'll put them in the same temporary directory.
      await exec(`javac -d ${tempDir} ${filePath}`, { timeout: EXECUTION_TIMEOUT });
    } catch (compilationError: any) {
      const errorMessage =
        compilationError.stderr ||
        compilationError.stdout ||
        'Unknown compilation error';
      
      try {
        const { simplifiedExplanation } = await explainCompilationError({
          errorMessage,
        });
        return { error: errorMessage, explanation: simplifiedExplanation };
      } catch (aiError) {
        console.error("AI explanation failed:", aiError);
        return { error: errorMessage, explanation: "Sorry, we couldn't generate an explanation for this error." };
      }
    }

    // Run the compiled code with input
    const runResult = await new Promise<RunResult>((resolve) => {
      // The `cwd` (current working directory) option is crucial. It tells the `java` process
      // to run from within the directory containing our compiled classes.
      // The `-cp .` argument tells Java to look for classes in the current directory (`.`).
      const javaProcess = spawn('java', ['-cp', '.', 'Main'], { cwd: tempDir });
      
      let stdout = '';
      let stderr = '';
      let timeout: NodeJS.Timeout;

      javaProcess.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      javaProcess.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      javaProcess.on('close', (code) => {
        clearTimeout(timeout);
        // A non-zero exit code usually indicates a real runtime error.
        // We also check stderr for any actual error content, filtering out common informational messages.
        const actualError = stderr.split('\n').filter(line => !line.includes('Picked up _JAVA_OPTIONS')).join('\n').trim();
        
        if (code !== 0 && actualError) {
           resolve({ error: actualError });
        } else {
           // On successful execution, stdout contains the primary output.
           // We return stdout, but can also include non-error stderr messages if stdout is empty.
           resolve({ output: stdout || stderr });
        }
      });

      javaProcess.on('error', (err) => {
        clearTimeout(timeout);
        resolve({ error: `Failed to start process: ${err.message}` });
      });

      // Write the input to stdin
      if (input) {
        javaProcess.stdin.write(input);
      }
      javaProcess.stdin.end();

      // Timeout logic
      timeout = setTimeout(() => {
        javaProcess.kill('SIGKILL');
        resolve({ error: `Execution timed out after ${EXECUTION_TIMEOUT / 1000} seconds.` });
      }, EXECUTION_TIMEOUT);
    });
    
    return runResult;

  } catch (e: any) {
    console.error('File system or execution error:', e);
    return {
      error: `An unexpected server error occurred: ${e.message}`,
    };
  } finally {
    // Cleanup the temporary directory
    await fs.rm(tempDir, { recursive: true, force: true });
  }
}
