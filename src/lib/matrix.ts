// Matrix operations
export class Matrix {
  rows: number;
  cols: number;
  data: number[][];

  constructor(rows: number, cols: number, data?: number[][]) {
    this.rows = rows;
    this.cols = cols;
    if (data) {
      this.data = data;
    } else {
      this.data = Array(rows).fill(0).map(() => Array(cols).fill(0));
    }
  }

  static zeros(rows: number, cols: number): Matrix {
    return new Matrix(rows, cols);
  }

  get(i: number, j: number): number {
    return this.data[i][j];
  }

  set(i: number, j: number, val: number) {
    this.data[i][j] = val;
  }

  add(other: Matrix): Matrix {
    const res = Matrix.zeros(this.rows, this.cols);
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        res.set(i, j, this.get(i, j) + other.get(i, j));
      }
    }
    return res;
  }

  multiply(other: Matrix): Matrix {
    const res = Matrix.zeros(this.rows, other.cols);
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < other.cols; j++) {
        let sum = 0;
        for (let k = 0; k < this.cols; k++) {
          sum += this.get(i, k) * other.get(k, j);
        }
        res.set(i, j, sum);
      }
    }
    return res;
  }
}

// Gaussian elimination for Ax = B
export function solve(A: Matrix, B: Matrix): Matrix {
  const n = A.rows;
  const m = B.cols;
  // Create augmented matrix
  const aug = Array(n).fill(0).map(() => Array(n + m).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) aug[i][j] = A.get(i, j);
    for (let j = 0; j < m; j++) aug[i][n + j] = B.get(i, j);
  }

  // Forward elimination
  for (let i = 0; i < n; i++) {
    // Pivot
    let maxEl = Math.abs(aug[i][i]);
    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(aug[k][i]) > maxEl) {
        maxEl = Math.abs(aug[k][i]);
        maxRow = k;
      }
    }

    // Swap
    for (let k = i; k < n + m; k++) {
      const tmp = aug[maxRow][k];
      aug[maxRow][k] = aug[i][k];
      aug[i][k] = tmp;
    }

    // Eliminate
    for (let k = i + 1; k < n; k++) {
      const c = -aug[k][i] / (aug[i][i] || 1e-15);
      for (let j = i; j < n + m; j++) {
        if (i === j) {
          aug[k][j] = 0;
        } else {
          aug[k][j] += c * aug[i][j];
        }
      }
    }
  }

  // Back substitution
  const x = Matrix.zeros(n, m);
  for (let i = n - 1; i >= 0; i--) {
    for (let j = 0; j < m; j++) {
      let sum = 0;
      for (let k = i + 1; k < n; k++) {
        sum += aug[i][k] * x.get(k, j);
      }
      x.set(i, j, (aug[i][n + j] - sum) / (aug[i][i] || 1e-15));
    }
  }

  return x;
}
