class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        if (s.length % 2 !== 0) return false;
        const stack = [];
        const pairs = {
            ")": "(",
            "}": "{",
            "]": "["
        };
        for (const ch of s) {
            if (ch === "(" || ch === "{" || ch === "[") {
                stack.push(ch);
            } else {
                if (stack.length === 0 || stack[stack.length - 1] !== pairs[ch]) {
                    return false;
                }
                stack.pop();
            }
        }
        return stack.length === 0;
    }
}
