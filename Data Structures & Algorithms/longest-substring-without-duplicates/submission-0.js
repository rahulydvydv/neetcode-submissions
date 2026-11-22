class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let left = 0;
        let maxlength = 0;
        const charset = new Set();
        for(let right = 0; right < s.length; right++){
            while(charset.has(s[right])){
                charset.delete(s[left])
                left++;
            }
            charset.add(s[right])
            maxlength = Math.max(maxlength , right - left +1)
        }
        return maxlength;
    }
}
