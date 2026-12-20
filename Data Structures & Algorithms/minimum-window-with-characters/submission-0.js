class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
         let left = 0;
    let k = t.length;
    let subString = "";
    let min_length = Infinity;
    let map = new Map();
    for (let i = 0; i < t.length; i++) {
      map.set(t[i], (map.get(t[i]) || 0) + 1);
    }
    let map2 = new Map();
    for (let right = 0; right < s.length; right++) {
      map2.set(s[right], (map2.get(s[right]) || 0) + 1);
      if (map2.get(s[right]) <= map.get(s[right])) {
        k--;
      }

      while (k === 0) {
        let window = s.slice(left, right + 1);
        if (min_length > window.length) {
          min_length = window.length;
          subString = window;
        }
        map2.set(s[left], (map2.get(s[left]) || 0) - 1);
        if (map2.get(s[left]) < map.get(s[left])) {
          k++;
        }
        left++;
      }
    }
    return subString;
    }
}
