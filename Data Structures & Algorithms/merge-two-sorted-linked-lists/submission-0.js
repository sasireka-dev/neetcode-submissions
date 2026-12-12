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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
        let sentinel = new ListNode();
        let scopy=sentinel;
        sentinel.next=list1;

        while(list1 && list2){
          if(list1.val<list2.val){
            sentinel.next=list1;
            list1=list1.next;
          }else{
            sentinel.next=list2;
            list2=list2.next;
          }
          sentinel=sentinel.next;
        }
        sentinel.next= list1 || list2;
        return scopy.next;
    }
}
