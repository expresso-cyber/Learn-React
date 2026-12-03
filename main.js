
function twoSum(nums, target) {
    // Validate inputs
    if (!Array.isArray(nums)) {
        throw new TypeError("nums must be an array.");
    }

    if (!Number.isFinite(target)) {
        throw new TypeError("target must be a finite number.");
    }

    for (let k = 0; k < nums.length; k++) {
        if (!Number.isFinite(nums[k])) {
            throw new TypeError("All array elements must be finite numbers.");
        }
    }

    // Check if nums is sorted in ascending order
    let isSorted = true;

    for (let k = 1; k < nums.length; k++) {
        if (nums[k] < nums[k - 1]) {
            isSorted = false;
            break;
        }
    }

    if (isSorted) {
        // Case 1: Already sorted
        let f = 0;
        let l = nums.length - 1;

        while (f < l) {
            const sum = nums[f] + nums[l];

            if (sum === target) {
                return {
                    values: [nums[f], nums[l]],
                    indices: [f, l],
                    sum: sum
                };
            } else if (sum < target) {
                f++;
            } else {
                l--;
            }
        }
    } else {
        // Case 2: Unsorted array
        const arr = [];

        for (let k = 0; k < nums.length; k++) {
            arr.push({
                v: nums[k],
                i: k
            });
        }

        arr.sort((a, b) => a.v - b.v);

        let f = 0;
        let l = arr.length - 1;

        while (f < l) {
            const valF = arr[f];
            const valL = arr[l];
            const sum = valF.v + valL.v;

            if (sum === target) {
                return {
                    values: [valF.v, valL.v],
                    indices: [valF.i, valL.i],
                    sum: sum
                };
            } else if (sum < target) {
                f++;
            } else {
                l--;
            }
        }
    }

    // No valid pair found
    return null;
}

module.exports = twoSum;
