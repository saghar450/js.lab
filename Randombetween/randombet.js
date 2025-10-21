function randombet(min,max){
    return Math.floor(Math.random()*(max-min))+min;
    
}
console.log(randombet(10,30));