/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var truncateSentence = function(s, k) {
    let newS = [];
    let splited = s.split(" ");
    newS = splited.slice(0,k);
    let stringify = newS.join(" ");
    return stringify;
};