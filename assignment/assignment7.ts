/*Assignment: Write a program to perform the following tasks:
1. Count the total number of words in the sentence.
2. Print the sentence words in reverse order.
3. Convert the first character of each word to uppercase and print original sentence

String sentence = "Java programming is fun and challenging";*/


//1)
let Sentence: string = "Java programming is fun and challenging"
let splitSentence:string[] = Sentence.split(" ")

console.log("Split sentence:  ",splitSentence)
console.log(`The total number of words in the sentence is : ${splitSentence.length}`)

//2)
// console.log(splitSentence.reverse())


let reverse: string="";

for(let i:number=splitSentence.length-1; i>=0; i--){
    reverse += splitSentence[i] + " ";
}
console.log(reverse.trim())

//3)
let upp:string="";
let rem:string=""
let finalWord:string=""

for (let i:number=0 ;i<splitSentence.length;i++){
   upp=splitSentence[i].charAt(0).toUpperCase()// picking first word from array.first word's first char.changing it to uppercase and storing it in upp
   rem=splitSentence[i].slice(1)  // storing the remaining chars in the rem by sclice method
   finalWord+=upp+rem+"   "    // concat both in the final word

}
console.log(upp)  // uppercase for first char of the word in the array
console.log(rem) // remainig chars in the word
console.log(finalWord)  // final word with first letter capital


