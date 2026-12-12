/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head) {
        if(!head) return false;
        let s= head;
        let f=head.next;

        while(s!==f){
            if(!f || !f.next){
                return false;
            }
            s=s.next;
            f=f.next.next;
        }
        return true;
    }
}
