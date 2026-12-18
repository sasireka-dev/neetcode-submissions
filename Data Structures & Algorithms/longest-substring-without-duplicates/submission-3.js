class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let i =0, j=0;
        let maxWS=0;
        let map={};

        while(j<s.length){
            if(s[j] in map &&  map[s[j]]>=i){
               i=map[s[j]]+1;
            }
            
            maxWS=Math.max(maxWS, j-i+1);
            map[s[j]]=j;
            j++;
        }
        return maxWS;
    }
}
