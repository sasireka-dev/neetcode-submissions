class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length!==t.length) return false;
        let map={};

        for(let i=0;i<s.length;i++){
            if(map[s[i]]) map[s[i]]++;
            else map[s[i]]=1;
        }
        for(let j=0;j<t.length;j++){
            if(!map[t[j]]) return false;
            else map[t[j]]--;
        }
        return Object.values(map).every(ele=>ele===0)
    }
}
