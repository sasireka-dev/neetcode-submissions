class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let i=0;
        let j = heights.length-1;
        let maxWater=0;

        while(i<j){
            console.log((j-i)*Math.min(heights[i],heights[j]));
            maxWater=Math.max(maxWater, (j-i)*Math.min(heights[i],heights[j]));
            if(heights[i]<heights[j]) i++;
            else j--;
        }
        return maxWater;
    }
}
