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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let sentinel = new ListNode();
        sentinel.next=head;
        let curr= sentinel;
        let length=0;
         while(curr){
            length++;
            curr=curr.next;
         }
         let del = length-n;
         curr=sentinel;
         for(let i=0;i<del-1;i++){
             curr=curr.next;
         }
         curr.next=curr.next.next;
         return sentinel.next;
    }
}
