class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    sortArray(nums) {
        return mergeSort(nums);
    }
}

function merge(arr1, arr2) {
    const merged = [];
    let p1 = 0, p2 = 0;
    while (p1 < arr1.length && p2 < arr2.length) {
        if (arr1[p1] < arr2[p2]) {
            merged.push(arr1[p1]);
            p1++;
        } else {
            merged.push(arr2[p2]);
            p2++
        }
    }

    if (p1 < arr1.length) {
        merged.push(...arr1.slice(p1));
    } else {
        merged.push(...arr2.slice(p2));
    }

    return merged;
}

function mergeSort(arr) {
    if (arr.length < 2) return arr;

    const mid = Math.floor(arr.length/2);
    const front = mergeSort(arr.slice(0, mid));
    const back = mergeSort(arr.slice(mid, arr.length));

    return merge(front, back);
}