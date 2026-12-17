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
     * @return {ListNode}
     */
    swapPairs(head) {
        if (!head || !head.next) return head;

        const dummy = new ListNode();
        dummy.next = head;

        let node = dummy;

        while (node && node.next) {
            swapNextPair(node);

            node = node.next;

            if (!node.next) break;

            node = node.next;
        }

        return dummy.next;
    }
}

/*
    d 2 1 4 3
            |
      
    
 */

function swapNextPair(prev) {
    if (!prev.next || !prev.next.next) return;

    // prev -> a -> b -> next | null
    // prev -> b -> a -> next | null
    let a = prev.next;
    let b = prev.next.next;

    prev.next = b;
    a.next = b.next;
    b.next = a;

    return;
}

/*
  pointers to consider
  - pointer from previous node needs to point to swapped node
  - new tail needs to point to next node


    set a dummy head
    swap the next two node
    traverse 2 nodes

    swap nodes helper - no op if only a single node

    d 2 1 4 3 5
            |
 */