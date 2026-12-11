
// ========================================
// BUBBLE SORT
// ========================================

function bubbleSort(data, attribute, descending = true) {

    const result = [...data];

    for (let i = 0; i < result.length - 1; i++) {

        for (let j = 0; j < result.length - i - 1; j++) {

            const swap = descending
                ? result[j][attribute] < result[j + 1][attribute]
                : result[j][attribute] > result[j + 1][attribute];

            if (swap) {

                let temp = result[j];

                result[j] = result[j + 1];

                result[j + 1] = temp;

            }

        }

    }

    return result;

}


// ========================================
// SORTING ANIMATION GENERATOR
// ========================================

function generateSortingSteps(data, attribute, algorithm) {

    const arr = [...data];

    const steps = [];

    let comparisons = 0;

    let swaps = 0;

    function record(active, message, type) {

        steps.push({

            data: [...arr],

            active: [...active],

            message: message,

            type: type,

            comparisons: comparisons,

            swaps: swaps

        });

    }

    function compare(i, j) {

        comparisons++;

        record(
            [i, j],
            "Comparing " + arr[i].name +
            " (" + arr[i][attribute] + ") with " +
            arr[j].name +
            " (" + arr[j][attribute] + ")",
            "compare"
        );

    }

    function swap(i, j) {

        const message =
            "Swapping " + arr[i].name +
            " and " + arr[j].name;

        let temp = arr[i];

        arr[i] = arr[j];

        arr[j] = temp;

        swaps++;

        record([i, j], message, "swap");

    }


    // BUBBLE SORT

    if (algorithm === "bubble") {

        for (let i = 0; i < arr.length - 1; i++) {

            for (let j = 0; j < arr.length - i - 1; j++) {

                compare(j, j + 1);

                if (arr[j][attribute] < arr[j + 1][attribute]) {

                    swap(j, j + 1);

                }

            }

        }

    }


    // SELECTION SORT

    else if (algorithm === "selection") {

        for (let i = 0; i < arr.length - 1; i++) {

            let maxIndex = i;

            for (let j = i + 1; j < arr.length; j++) {

                compare(maxIndex, j);

                if (arr[j][attribute] > arr[maxIndex][attribute]) {

                    maxIndex = j;

                }

            }

            if (maxIndex !== i) {

                swap(i, maxIndex);

            }

        }

    }


    // INSERTION SORT

    else if (algorithm === "insertion") {

        for (let i = 1; i < arr.length; i++) {

            let j = i;

            while (j > 0) {

                compare(j - 1, j);

                if (arr[j - 1][attribute] >= arr[j][attribute]) {

                    break;

                }

                swap(j - 1, j);

                j--;

            }

        }

    }

    record(
        [],
        "Sorting completed successfully!",
        "complete"
    );

    return steps;

}

function mergeSort(data, attribute, descending = true) {

    if (data.length <= 1) {
        return [...data];
    }

    const middle = Math.floor(data.length / 2);

    const left = mergeSort(
        data.slice(0, middle),
        attribute,
        descending
    );

    const right = mergeSort(
        data.slice(middle),
        attribute,
        descending
    );

    return mergeArrays(
        left,
        right,
        attribute,
        descending
    );
}


function mergeArrays(left, right, attribute, descending) {

    const result = [];

    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {

        const takeLeft = descending
            ? left[i][attribute] >= right[j][attribute]
            : left[i][attribute] <= right[j][attribute];

        if (takeLeft) {

            result.push(left[i]);
            i++;

        } else {

            result.push(right[j]);
            j++;

        }

    }

    return result.concat(
        left.slice(i),
        right.slice(j)
    );

}

