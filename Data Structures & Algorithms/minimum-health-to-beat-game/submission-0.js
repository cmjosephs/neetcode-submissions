class Solution {
    /**
     * @param {number[]} damage
     * @param {number} armor
     * @return {number}
     */
    minimumHealth(damage, armor) {
        let maxDamage = 0;
        let sum = 0;

        for (let round of damage) {
            sum += round;
            maxDamage = Math.max(maxDamage, round);
        }

        sum -= Math.min(armor, maxDamage);

        return sum + 1;
    }
}

/*
    Find the sum from damage and the max value

    subtract armor from the max value

    subtract the min between max value or armor from sum - whichever is smaller

    return the new sum + 1

    TC: O(n)


    Binary search?
    - need sum all the vals in damage b/c that's what tells us our starting health

 */