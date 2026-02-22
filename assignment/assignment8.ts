/*Assignment: Write a program to search for all occurrences of a “Java” word in the paragraph and print their
indexes.
1. Find total number of occurrences
2. Print count and Indexes of the word

String paragraph = "Java is a popular programming language. Java is used for web development, mobile applications, and more."  */

let para: string = "Java is a popular programming language. Java is used for web development, mobile applications, and more.";

let searchWord: string = "Java";
let index: number = para.indexOf(searchWord);
let count: number = 0;

while (index !== -1) {
    console.log("Found at index:", index);
    count++;

    // Move search position forward
     index = para.indexOf(searchWord, index + searchWord.length);
}

console.log("Total occurrences:", count);