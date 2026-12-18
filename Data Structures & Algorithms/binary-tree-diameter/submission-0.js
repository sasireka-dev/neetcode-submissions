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
    diameterOfBinaryTree(root) {
      let diameter=0;
      let traverse=(curr)=>{
          if(!curr) return 0;
          let leftTree= traverse(curr.left);
          let rightTree=traverse(curr.right);
          diameter=Math.max(diameter, leftTree+rightTree);
          return Math.max(leftTree,rightTree)+1;
      }
      traverse(root);
      return diameter;
    }
}
