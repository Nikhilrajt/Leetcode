/**
 * @param {number[]} nums
 * @return {number}
 */
var arraySign = function(nums) {
    let product = 1;
    let result;
    for(let i=0;i<nums.length;i++){
        product = product * nums[i];
    }
    if(product > 0){
        result = 1;
    }
    else if(product < 0){
        result = -1;
    }
    else{
        result = 0;
    }
    return result;
};