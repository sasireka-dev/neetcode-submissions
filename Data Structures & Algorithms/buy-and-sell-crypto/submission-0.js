class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let result = -Infinity;
        let min= prices[0];
        for(let i=1;i<prices.length;i++){
            result=Math.max(result, prices[i]-min);
            min= Math.min(min, prices[i])
        }
        return result<0? 0 : result;
    }
}
