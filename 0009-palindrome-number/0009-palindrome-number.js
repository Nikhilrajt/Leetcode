/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    let reversed = 0;
    let original = x;
    if(x < 0){
        return false;
    }
    while(x > 0){
    let lastDigit = x%10;
    let remaining = Math.floor(x/10);
    reversed = reversed * 10 + lastDigit;
    x = remaining;
    }
    return original === reversed;
};