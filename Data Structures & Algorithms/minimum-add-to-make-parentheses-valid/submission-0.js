class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    minAddToMakeValid(s) {
        let adds = 0;
        let heights = 0;
        
        for (let c of s) {
            if (c === "(") {
                heights++;
            } else if (heights === 0) {
                adds++;
            } else {
                heights--;
            }
        }

        adds += heights;

        return adds;
    }
}

/*
    stack
    - loop over input
    - opening brackets add to stack -> can use counter as plot heights
    - closing brackets pop from stack
    - on pop -> if stack is empty then we need to inc result
    - on end -> remaining in stack should increase result

 */