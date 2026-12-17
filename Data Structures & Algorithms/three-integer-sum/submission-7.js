class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums= nums.sort((a,b)=>a-b);
        let ans = [];
        for(let i=0;i<nums.length;i++){
            if(nums[i]!==nums[i-1]){
                this.twoSum(nums,i,ans)
            }
        }
       return ans;
    }

    twoSum(arr,x,ans){
         let i = x+1;
         let j = arr.length-1;
    while(i<j){
      if((arr[x]+arr[i]+arr[j]) === 0){
            ans.push([arr[x],arr[i],arr[j]]);
            i++;
            j--;
            while(i<j && arr[i]===arr[i-1]){
                i++;
            }
         }else if((arr[x]+arr[i]+arr[j]) < 0 ){
               i++;
         }else{
            j--;
         }
      }       
    }
}

