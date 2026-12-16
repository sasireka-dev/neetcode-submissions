class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let res=[];
        for(let s of strs){
            res.push(`${s.length}#${s}`)
        }
        return res.join('')
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        if(str.length===0) return [];
        let res=[];
        let i=0;

        while(i<str.length){
            let j=i;
            while(str[j]!=='#'){
                j++;
            }
            let len = parseInt(str.substring(i,j),10);
            i=j+1;
            res.push(str.substring(i,i+len));
            i+=len;
        }
        return res;
    }
}
