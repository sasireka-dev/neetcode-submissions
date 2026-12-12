class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let hash={};

        for(let i=0;i<strs.length;i++){
            let word= strs[i];
            let array= new Array(26).fill(0);
            for(let j =0;j<word.length;j++){
                array[word.charCodeAt(j)-'a'.charCodeAt()]++;
            }
           let key='';

           for(let k=0;k<26;k++){
            key+=`${String.fromCharCode(k+97)}${array[k]}`;
           }

            if(hash[key]){
                hash[key].push(word);
            }else{
                hash[key]=[word];
            }
        }
        return Object.values(hash)
    }
}
