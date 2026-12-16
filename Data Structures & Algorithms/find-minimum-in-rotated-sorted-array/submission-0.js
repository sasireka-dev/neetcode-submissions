class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let l=0;
        let r= nums.length-1;
        while(l<=r){
           if(nums[l]<=nums[r]){
            return nums[l];
           }

           let m = Math.floor((l+r)/2);

           if(nums[l]<=nums[m]){
            l=m+1;
           }else{
            r=m;
           }
        }
    }
}
