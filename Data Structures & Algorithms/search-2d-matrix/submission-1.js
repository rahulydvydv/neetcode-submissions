class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
         let rows = matrix.length;
    let columns = matrix[0].length;
    let left = 0;
    let right = rows * columns - 1;
    while (right >= left) {
      let mid = left + Math.floor((right - left) / 2);
      let row = Math.floor(mid / columns);
      let column = mid % columns;
      let value = matrix[row][column];

      if (value === target) return true;
      else if (value <= target) left = mid + 1;
      else right = mid - 1;
    }
    return false;
    }
}
