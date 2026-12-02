function mincost(arr) {
    arr.sort((a, b) => a - b);

    let merged = [];
    let i = 0, j = 0;
    let cost = 0;

    function getMin() {
        if (i >= arr.length) return merged[j++];

        if (j >= merged.length) return arr[i++];

        if (arr[i] <= merged[j]) return arr[i++];

        return merged[j++];
    }

    while (arr.length - i + merged.length - j > 1) {
        let first = getMin();
        let second = getMin();

        let sum = first + second;
        cost += sum;

        merged.push(sum);
    }

    return cost;
}


module.exports=mincost;
