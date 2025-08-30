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
    return new Promise((resolve) => {
      const javaProcess = spawn('java', ['-cp', tempDir, 'Main']);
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
        // The "Picked up _JAVA_OPTIONS" message from Java is sent to stderr.
        // We check if stderr contains an actual error message before treating it as one.
        // A non-zero exit code usually indicates a real error.
        if (code !== 0) {
           resolve({ error: stderr || `Process exited with code ${code}` });
        } else {
           // On successful execution, stdout might be empty but stderr has info messages.
           // We return both, but prioritize stdout as the primary output.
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
        resolve({ error: 'Execution timed out after 10 seconds.' });
      }, EXECUTION_TIMEOUT);
    });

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
