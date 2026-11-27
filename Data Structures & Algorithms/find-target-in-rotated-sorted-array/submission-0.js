class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        const n = nums.length;
        const isBeforeSorted = (arr,i,t) => arr[i] < t;

        // check if array is sorted initially
        if (nums[0] < nums[n-1]) {
            const index = binarySearch(nums, target, isBeforeSorted, 0, n-1);
            return nums[index] === target ? index : -1;
        }

        const isBeforeRotatedArr = (arr,i,t) => arr[i] > t;

        let r = binarySearch(nums, nums[n-1], isBeforeRotatedArr, 0, n-1);
        let l = r - 1;

        // set pointers and out of range edge case check
        if (nums[0] <= target && target <= nums[l]) {
            r = l;
            l = 0;
        } else if (nums[r] <= target && target <= nums[n-1]) {
            l = r;
            r = n - 1;
        } else {
            return -1;
        }

        const index = binarySearch(nums, target, isBeforeSorted, l, r);
        return nums[index] === target ? index : -1;
    }
}

function binarySearch(arr, target, isBefore, l, r) {
    l = l ?? 0;
    r = r ?? arr.length - 1;

    // edge case - assumes target is first value in 'after' region
    if (arr[l] === target) return l;

    while (l + 1 < r) {
        const mid = Math.floor((l+r)/2);

        if (isBefore(arr, mid, target)) {
            l = mid;
        } else {
            r = mid;
        }
    }

    return r;

}