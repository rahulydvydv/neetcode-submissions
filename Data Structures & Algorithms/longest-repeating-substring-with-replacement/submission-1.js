class Solution {
  /**
   * @param {string} s
   * @param {number} k
   * @return {number}
   */
  characterReplacement(s, k) {
    let count_char = 0;
    let max_length = 0;
    let left = 0;
    let map = new Map();
    for (let right = 0; right < s.length; right++) {
      map.set(s[right], (map.get(s[right]) || 0) + 1);
      count_char = Math.max(count_char, map.get(s[right]));

    

      while (right - left +1 -count_char > k) {
        map.set(s[left], map.get(s[left]) - 1);
        left++;
        
      }

      max_length = Math.max(max_length, right - left + 1);
    }
    return max_length
  }
}
