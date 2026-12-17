class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let res=[];
        for(let s of strs){
            res.push(s.length, '#',s);
        }
        console.log(res.join(''))
        return res.join('');
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        if(str==='') return [];
        let res=[];
         let i =0;
        while(i<str.length){
          let j =i;


          while(str[j]!=='#'){
            j++;
          }
          let len = Number(str.substring(i,j));
          i=j+1;
          res.push(str.substring(i,i+len))
          i=i+len;
        }
        return res;
    }
}
