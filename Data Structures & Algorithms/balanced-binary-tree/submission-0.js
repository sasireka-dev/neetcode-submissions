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
     * @return {boolean}
     */
    isBalanced(root) {
        let result= true;
        let traverse=(curr)=>{
            if(!curr) return 0;
            let leftTree= traverse(curr.left);
            let rightTree= traverse(curr.right);
            if(Math.abs(leftTree-rightTree)>1) result= false;
             return Math.max(leftTree,rightTree)+1;
        }
        traverse(root);
        return result;
    }
}
