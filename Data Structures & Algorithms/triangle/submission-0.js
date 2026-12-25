class Solution {
    /**
     * @param {number[][]} triangle
     * @return {number}
     */
    minimumTotal(triangle) {
        const height = triangle.length;

        for (let row = 1; row < triangle.length; row++) {
            for (let col = 0; col < triangle[row].length; col++) {
                let minPath;

                if (col === 0) {
                  minPath = triangle[row-1][col];
                } else if (col === triangle[row-1].length) {
                    minPath = triangle[row-1][col-1];
                } else {
                    minPath = Math.min(triangle[row-1][col], triangle[row-1][col-1]);
                }

                triangle[row][col] += minPath
            }
        }

        return Math.min(...triangle[height-1]);
    }


}

/*
    want min path sum

    greedy does not work 

    Recursion
    - do a recursive function starting at the top row and going down rows 

    DP
    can calculate min sum from the row before if can mutate array rows
    
 */