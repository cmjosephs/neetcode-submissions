class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map(); // { key: ListNode(val) }
        this.dummyHead = new ListNode(-1,-1);
        this.dummyTail = new ListNode(-1,-1);
        this.dummyHead.next = this.dummyTail
        this.dummyTail.prev = this.dummyHead;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if (!this.cache.has(key)) return -1;

        const node = this.cache.get(key);

        this._pop(node);

        this._insertMRU(node);

        return node.val;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        console.log(key, value)
        if (this.cache.has(key)) {
            const node = this.cache.get(key);
            node.val = value;
            this._pop(node);
            this._insertMRU(node);
            return;
        }

        const node = new ListNode(key, value);

        this.cache.set(key, node);
        this._insertMRU(node);

        if (this.cache.size > this.capacity) {
            const lru = this._getLRU();
            this._pop(lru);
            this.cache.delete(lru.key);
        }

        return;
    }

    _pop(node) {
        const prev = node.prev;
        const next = node.next;

        prev.next = next;
        next.prev = prev;

        node.prev = null;
        node.next = null;

        return node;
    }

    // Inserts linked list node at the Most Recently Used position in the list - the tail
    /*
        dh - dt
          \  /
            n
    
     */
    _insertMRU(node) {
        node.prev = this.dummyTail.prev;
        node.next = this.dummyTail;

        this.dummyTail.prev.next = node;
        this.dummyTail.prev = node
    }

    _getLRU() {
        return this.cache.size === 0 ? null : this.dummyHead.next;
    }
}

class ListNode {
    constructor(key, val) {
        this.key = key;
        this.val = val;
        this.next;
        this.prev;
    }
}

/*
    capacity - max size of the cache
    if at capacity and new items get added - remove the LRU

    use a linked list and hashmap
    hasmap stores ref to list node
    list node contains value

    LRU item is head of the list
    new items inserted at tail

    accessing items in list pop from current position and add to tail

    Linked List design
    - Need a reference to head and tail

    edge case
    - capacity is 1
    - put on existing item

             lru                     mru
    dummy -> head -> node -> node -> tail


    dummy -> null
     
               t
    dummy <-> node

                        t
    dummy <-> node <-> node
 */