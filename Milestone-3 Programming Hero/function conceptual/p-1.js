function wordFrequency(sentence){
    let words = sentence.split(" ");
    let wordCount = {};

    for(let word of words){
        let wordLowercase = word.toLowerCase();

        if(wordCount.hasOwnProperty(wordLowercase)){
            wordCount[wordLowercase] = wordCount[wordLowercase] + 1;
        } else {
            wordCount[wordLowercase] = 1;
        }
    }
    return wordCount;
}

let output = wordFrequency("I love js and i love coding and js is fun Fun FUn");
console.log(output);
