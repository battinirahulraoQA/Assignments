/* Assignment: Write a program to print * in triangle pattern
1. If I will pass int rows = 5 then it should print triangle with 5 Rows
*
**
***
****
******/ 

function starT(row:number){
for(let i=1;i<=row;i++){
    console.log(" ".repeat(row-i)+"*".repeat(i))
}}

starT(5)

