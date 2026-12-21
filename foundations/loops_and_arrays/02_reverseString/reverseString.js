const reverseString = function(str) {
    let reverse_str = [];

    for(let i = str.length-1; i>=0; i--){
        reverse_str.push(str[i]);
    }

    return reverse_str.join('');

};

// Do not edit below this line
module.exports = reverseString;
