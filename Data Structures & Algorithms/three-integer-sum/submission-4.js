class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let ans=[];
      nums=nums.sort((a,b)=>a-b)
       for(let i=0;i<nums.length;i++){
        if(nums[i]!== nums[i-1]){
          this.twoSum(nums, i, ans);
        }
       }
       return ans;
    }

    twoSum(arr,x,ans){
      let i = x+1;
      let j = arr.length-1;
      while(i<j){
        let sum = arr[x]+arr[i]+arr[j];
        if(sum===0){
            ans.push([arr[x], arr[i], arr[j]]);
            i++;
            j--;
            while(i<j && arr[i]===arr[i-1]){
                i++;
            }
        }
        else if(sum<0){
            i++;
        }else{
            j--;
        }
      }
    }
}




