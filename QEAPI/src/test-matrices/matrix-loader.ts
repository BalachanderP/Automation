import * as fs from 'node:fs';

export class MatrixLoader {
  static loadMatrixFile<T>(matrixPath: string): T {
    const content = fs.readFileSync(matrixPath, 'utf8');
    return JSON.parse(content) as T;
  }
}
