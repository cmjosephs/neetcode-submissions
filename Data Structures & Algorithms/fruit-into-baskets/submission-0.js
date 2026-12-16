class Solution {
    /**
     * @param {number[]} fruits
     * @return {number}
     */
    totalFruit(fruits) {
        const freqs = new Map();
        let maxFruits = 0;
        let l = 0, r = 0;

        while (r < fruits.length) {
            if (freqs.size <= 2) { // open window
                freqs.set(
                    fruits[r], 
                    (freqs.get(fruits[r]) ?? 0) + 1
                ); 
                r++;
            } else { // close window
                freqs.set(fruits[l], freqs.get(fruits[l]) - 1);

                if (freqs.get(fruits[l]) === 0) {
                    freqs.delete(fruits[l]);
                }

                l++;
            }

            if (freqs.size <= 2) {
                maxFruits = Math.max(maxFruits, r - l);
            }
        }

        return maxFruits;
    }
}

/*
    can only hold two fruits in baskets

    want the max number of fruits you can pick

    must stop if you reach a fruit that is different

    sliding window 

    window condition is that the window can only contain two unique values

    maximize the window size


    Implementation - dynamic size maximum window

    keep a frequency hashmap to track the counts of the fruits in the window

    open window if next element keeps hashmap size <= 2

    close window if hashmap size is over 2


    [1,2,3,2,2]
     l
           r

 */