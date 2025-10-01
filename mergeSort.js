function mergeSort(theArray, min = 0, max = theArray.length - 1) {
    if (min < max) {
        let mid = Math.floor(((min + max) / 2));
        mergeSort(theArray, min, mid);
        mergeSort(theArray, mid + 1, max);
        merge(theArray, min, mid, max);
    }

    return theArray;

}

function merge(theArray, min, mid, max) {
    let helpArray = [];
    let i = min;
    let j = mid + 1;
    let k = min;
    
    for (;i <= mid && j <= max;) {
        if(theArray[i] < theArray[j]) {
            helpArray.push(theArray[i]);
            i++;
            k++;
        } else {
            helpArray.push(theArray[j]);
            j++;
            k++;
        }
    }

    if (i <= mid) {
        for (; i <= mid; i++) {
            helpArray.push(theArray[i]);
            k++
        }
    } else {
        for (; j <= max; j++) {
            helpArray.push(theArray[j]);
            k++
        }
    }

    let helpIndex = 0
    for (let help = min; help <= max; help++) {
        theArray[help] = helpArray[helpIndex];
        helpIndex++;
    }

    return;
}

console.log(mergeSort([105, 79, 100, 110]));