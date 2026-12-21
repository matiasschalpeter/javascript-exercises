const repeatString = function(word, times) {
    if(times>=0){
        let arr = [];
        for(let i=0; i<times; i++){
            arr.push(word);
        }
        return arr.join('');
    }else{
        return 'ERROR';
    }
};

// Do not edit below this line
module.exports = repeatString;
