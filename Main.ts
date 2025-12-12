function merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[] {
    const result: number[] = [];
    let c1 = 0;
    let c2 = 0;
    let c3 = collection_3.length - 1;

    while (c1 < collection_1.length || c2 < collection_2.length || c3 >= 0) {
        const val1 = (c1 < collection_1.length) ? collection_1[c1]! : Infinity;
        const val2 = (c2 < collection_2.length) ? collection_2[c2]! : Infinity;
        const val3 = (c3 >= 0) ? collection_3[c3]! : Infinity;

        if (val1 <= val2 && val1 <= val3) {
            result.push(val1);
            c1++;
        } else if (val2 <= val1 && val2 <= val3) {
            result.push(val2);
            c2++;
        } else {
            result.push(val3);
            c3--;
        }
    }
    return result;
}

console.log("TestCase 1: Normal Number");
const testA1 = [10, 20, 30, 40, 50];
const testB1 = [15, 25, 35, 45, 55];
const testC1 = [12, 22, 32, 42, 52];
console.log(merge(testA1,testB1,testC1));
console.log("TestCase 2: Null Number");
const testA2: number[] = [];
const testB2 = [15, 25, 35, 45, 55];
const testC2 = [12, 22, 32, 42, 52];
console.log(merge(testA2,testB2,testC2));
console.log("TestCase 3: Negative Number");
const testA3 = [-10, -20, -30, -40, -50];
const testB3 = [-15, -25, -35, -45, -55];
const testC3 = [-12, -22, -32, -42, -52];
console.log(merge(testA3,testB3,testC3));