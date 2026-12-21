const removeFromArray = function(arr, ...elements_remove) {
    for(let i=arr.length-1; i>=0; i--){
            if(elements_remove.includes(arr[i])){
                arr.splice(i,1);
            }
    }
    return arr;
};

// Do not edit below this line
module.exports = removeFromArray;
