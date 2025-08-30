'use server';

import { promises as fs } from 'fs';
import path from 'path';
import os from 'os';
import { exec as execCallback } from 'child_process';
import util from 'util';
import { explainCompilationError } from '@/ai/flows/explain-compilation-errors';

const exec = util.promisify(execCallback);
const EXECUTION_TIMEOUT = 10000; // 10 seconds

type RunResult = {
  output?: string;
  error?: string;
  explanation?: string;
};

export async function runJavaCode(code: string): Promise<RunResult> {
  if (!code.trim()) {
    return { error: 'No code received. Please enter some Java code to run.' };
  }

  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'java-compiler-'));
  const filePath = path.join(tempDir, 'Main.java');

  try {
    await fs.writeFile(filePath, code);

    // Compile the code
    try {
      await exec(`javac ${filePath}`, { timeout: EXECUTION_TIMEOUT });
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

    // Run the compiled code
    try {
      const { stdout } = await exec(`java -cp ${tempDir} Main`, {
        timeout: EXECUTION_TIMEOUT,
      });
      return { output: stdout };
    } catch (runtimeError: any) {
      return {
        error:
          runtimeError.stderr ||
          runtimeError.stdout ||
          'Unknown runtime error',
      };
    }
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
