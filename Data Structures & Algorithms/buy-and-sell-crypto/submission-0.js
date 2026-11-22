class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let dayprice = prices[0];
        let profit = 0;
        let maxProfit = 0;
        for(let i = 1; i < prices.length; i++){
            if(dayprice > prices[i]){
                dayprice = prices[i]
            }
            else{
                profit = prices[i] - dayprice;
            }
            maxProfit = Math.max(maxProfit,profit)
        }
        return maxProfit

    }
}
