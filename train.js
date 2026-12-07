//========= MIT TASK-B ========

function countDigits(digits){
    let count = 0;
    for (const i of digits){
        if(i>=0 && i<=9){
            count++
        }
    }
    return count;
}
console.log(countDigits("kahid829376"))



//========= MIT TASK-A ========

// function counter(letter, word){
//     let count = 0;
//     for(const a of word) {
//         if(a===letter){
//             count++;
//         }
//     }
//     return count;
// }
// console.log(counter('e', 'engineer'))




// console.log("ADVICES FROM JACK MA");
// const list=[
//     "be a good student", //-20
//     "do not be afraid of making mistakes", //20-30
//     "work on yourself", //30-40
//     "do what you are good at", //40-50
//     "invest in children", //50-60
//     "rest", //60+
// ];

 
//==========SYNCHRONOUS FUNCTIONS WITH CALLBACK,
//==========NODE JS LOOP EVENT==========


// function advice(age, callback) {
//     if (typeof age!=="number") callback("type a number", null);
//     else if (age<=20){
//             callback(null, list[0]) 
//     }
//     else if (age>20 && age<=30) {
//         setTimeout(function(){
//             callback(null, list[1]);
//         });
//     }
//     else if (age>30 && age<=40) {
//         setTimeout(function(){
//             callback(null, list[2]);
//         });
//     }
//     else if (age>40 && age<=50) {
//         setTimeout(function(){
//             callback(null, list[3]);
//         });
//     }
//     else if (age>50 && age<=60) {
//         setTimeout(function(){
//             callback(null, list[4]);
//         });
//     }
//     else {
//         setTimeout(function(){
//             callback(null, list[5]);
//         },3000)
        
//     }
// }
// console.log("passed here 0");
// advice(63, (err, data)=>{
//     if (err) console.log("Error:", err);
//     console.log("Advice for your age:", data);
// });
// console.log("passed here 1");


//==========ASYNCHRONOUS FUNCTIONS==========

// async function advice(age) {
//     if (typeof age!=="number") throw new Error ("Please, type a number!");
//     else if (age >=0 && age<=20) return list[0];
//     else if (age>20 && age<=30) return list[1];
//     else if (age>30 && age<=40) return list[2];
//     else if (age>40 && age<=50) return list[3];
//     else if (age>50 && age<=60) return list[4];
//     else {
//        return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//           resolve(list[5]);
//         },3000)
//        });
//      }
// }

// async function run() {
//     let jvb = await advice(20);
//     console.log(jvb);
//     jvb = await advice(95);
//     console.log(jvb);
//     jvb = await advice(45);
//     console.log(jvb);
// }
// run();



// //then/catch
// console.log("passed here 0");
// advice(6)
// .then((data)=>{
//     advice(96)
// .then((data)=>{
//     advice(36)
// .then((data)=>{
//     console.log("ADVICE:", data);
//     })
// .catch((err)=>{
//     console.log("ERROR", err);
// });
//     console.log("ADVICE:", data);
//     })
// .catch((err)=>{
//     console.log("ERROR", err);
// });
//     console.log("ADVICE:", data);
//     })
// .catch((err)=>{
//     console.log("ERROR", err);
// });
// console.log("passed here 1")