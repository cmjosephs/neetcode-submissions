/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxPathSum(root) {
        let maxPath = -Infinity;

        function dfs(node) {
            if (!node) return 0;

            // drops negative path sum subtrees
            const left = Math.max(0,dfs(node.left));
            const right = Math.max(0,dfs(node.right));

            // check if path thru node is an answer
            maxPath = Math.max(maxPath, left + node.val + right);

            // picks the best path out of subtrees
            return Math.max(left, right) + node.val;
        }
        
        dfs(root);
        return maxPath;
    }
}
/*
    node vals can +/- integers

    edge cases:
    - all values negative -> output is max value node in
    - single node

    should keep the max path sum found at any node


    traverse subtrees and build the max path you can from the current node
    preorder dfs - traverse left, then right, then current node

    base case - return 0

    take the max of left, right, or 0 if both are negative  
        0 'resets' the path to start on the current node
    
    add the current node to the max subtree path
    update result 

    return path sum from this node


 */