class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    maxVowels(s, k) {
        const vowels = new Set(['a','e','i','o','u']);

        let maxVowels = 0;
        let currVowels = 0;
        let l = 0, r = 0;

        while (r < s.length) {
            if (vowels.has(s[r])) currVowels++;
            r++;

            // window at size - eval result and slide l
            if (r - l === k) {
                maxVowels = Math.max(maxVowels, currVowels);

                if (vowels.has(s[l])) currVowels--;

                l++;
            }
        } 

        return maxVowels;
    }
}

/*
    sliding window of size k - maximize vowels in window

 */