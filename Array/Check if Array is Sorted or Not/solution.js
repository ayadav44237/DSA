function SortedArray(arr) {
    for (let n = 1; n < arr.length; n++) {
        if (arr[n] >= arr[n - 1]) {
            continue;
        }
        else {
            return false;
        }
    }
    return true;
}

//Time Complexity : O(n)
//Space Complexity: O(1)

let arr = [2, 2, 5, 5, 6, 7];
console.log(SortedArray(arr));