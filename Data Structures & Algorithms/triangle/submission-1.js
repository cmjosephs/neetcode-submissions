class Solution {
    /**
     * @param {number[][]} triangle
     * @return {number}
     */
    minimumTotal(triangle) {
        const mem = {};

        function dp(row, col) {
            if (row === triangle.length) {
                return 0;
            }

            const key = `${row},${col}`

            if (mem[key] !== undefined) return mem[key];
            
            return mem[key] = triangle[row][col] + Math.min(dp(row+1, col), dp(row+1, col+1));
        }

        return dp(0,0);
    }
}
