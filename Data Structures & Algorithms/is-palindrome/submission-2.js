class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        s=s.toLowerCase();
        let i=0;
        let j = s.length-1;

        while(i<j){
        if(s[i].match(/[a-z0-9]/i) && s[j].match(/[a-z0-9]/i)){
            if(s[i]!==s[j]){
                return false;
            }
            i++;
            j--;
        }
        else if(!s[i].match(/[a-z0-9]/i)){
            i++;
        }else{
            j--;
        }
        }
        return true;
    }
}
