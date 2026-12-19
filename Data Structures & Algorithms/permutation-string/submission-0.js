class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if(s1.length > s2.length)return false;
        function checkmap(map,map2){
            if(map.size !== map2.size) return false;
            for(let [key, value] of map2){
                if(map.get(key) !== value) 
                    return false;            
            }
            return true;
        }
        let left = 0;
        let k = s1.length;
        let map = new Map();
        for(let i = 0; i < s1.length; i++){
            map.set(s1[i], (map.get(s1[i]) || 0) +1)
        }
        let map2 = new Map();
        for(let right = 0; right < s2.length; right++){
            map2.set(s2[right] ,(map2.get(s2[right]) ||0) +1)
            if(k< right-left +1){
                map2.set(s2[left],(map2.get(s2[left]))-1)
                if(map2.get(s2[left]) === 0)map2.delete(s2[left])
                left++
            }
            if(right - left + 1 === k && checkmap(map, map2)){
                return true
             }
        }


        return false;
    }
}
