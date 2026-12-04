// function counter(letter,word){
//     let count=0;
//     for(const char of word){
//         if (char===letter){
//             count++
//         }
//     }
//     return count;
// }
// console.log(counter("n", "engineer"))

//Task: Write a function countDigits that takes a string and returns
//  how many digits (0–9) it contains.
function countDigits(...number){
    let count = 0;
    for (const item of number){
        if(item>=0 ){
            count++
        }
    }
    return count;
}
console.log(countDigits('9', 'd', 8, 9, 0))