let nums = [1, 2, 3, 4, 5, 6, 7];

let oddnums = nums.filter((nums) => nums % 2 == 0);
let mulof2 = nums.map((nums) => nums * 2);

let sumOfNums = nums.reduce((sum, nums) => sum + nums, 0);

console.log(oddnums);
console.log(mulof2);

console.log(sumOfNums)