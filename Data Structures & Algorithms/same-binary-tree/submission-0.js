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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */
    isSameTree(p, q) {
        let ans = true;
        let traverse=(p1,q1)=>{
         if(!p1 && !q1){
           return;
         }
        if((!p1 || !q1) || (p1.val!==q1.val)){
            ans= false;
        }else{
            traverse(p1.left,q1.left);
            traverse(p1.right,q1.right);
        }
        }
    traverse(p,q);
    return ans;
    }
}
