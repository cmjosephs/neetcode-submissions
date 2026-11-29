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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        let counter = 0;

        function visit(node) {
            if (!node) return null;

            const left = visit(node.left);
            if (left !== null) return left;

            counter++;
            if (counter === k) {
                return node.val;
            }

            const right = visit(node.right);
            if (right !== null) return right;

            return null;
        }

        return visit(root);
    }
}

/*
    inorder traversal

    visit left subtree

    count the nodes you've seen

    if kth node then store answer

    add increment count

    k=3

                4
        2              6
    1      3        5     7

 */