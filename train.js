
//========= MIT TASK-k ========

// Berilayotgan parametr tarkibida nechta unli harf bor ekanligini aniqlovchi function tuzing.
// Masalan: countVowels("string") return 1

function countVowels(word){
  let count = 0;
  for (const i of word)
    if ( /[a,e,i,o,u]/i.test(i)){
      count++
    }
    return count;
}
console.log(countVowels("AA"))





//========= MIT TASK-F ========

// function findDoublers(text) {
//   const seen = new Set();

//   for (const char of text.toLowerCase()) {
//     if (/\p{L}/u.test(char)) {       // letters only
//       if (seen.has(char)) {          // already seen this letter
//         return true;
//       }
//       seen.add(char);
//     }
//   }

//   return false;
// }

// console.log(findDoublers("hello")); // true
// console.log(findDoublers("Felix")); // false
// console.log(findDoublers("Anna"));  // true


//========= MIT TASK-D ========

// function checkContent(a,b){
//     let string1 = [...a];
//     let string2 = [...b];
//     string1.sort();
//     string2.sort();
//     if(string1.length === string2.length && string1.every((value, index) => value === string2[index])) {
//         return true;
//     } else return false;
// }
// console.log(checkContent("abcd", "cdab"))
 
//========= MIT TASK-C ========
// const moment = require ("moment")
// class Shop {
//     constructor(non, suv, palov){
//         this.non = non;
//         this.suv = suv;
//         this.palov = palov;
//     }
//     qoldiq(){
//         console.log(`Hozir ${moment().format('HH:mm')}da  ${this.non}ta non, ${this.suv}ta suv va ${this.palov}ta palov bor`)
//     }
//     sotish(mahsulot, miqdor){
//         if (this[mahsulot]>=miqdor){
//             this[mahsulot]-=miqdor;
//             console.log(`Hozir ${moment().format("HH:mm")}da ${miqdor}ta ${mahsulot} sotildi.`)
//             this.qoldiq()
//         }
//         else {
//             console.log(`Shuncha ${mahsulot}imiz yo'q!`)
//         }
//     }
//     qabul(mahsulot, miqdor){
//         this[mahsulot]+=miqdor;
//         console.log(`Hozir ${moment().format("HH:mm")}da ${miqdor}ta ${mahsulot} qabul qildik.`);
//         this.qoldiq()
//     }
// }
// const shop = new Shop(3,5,6);
// shop.qoldiq()
// shop.sotish("non", 1)
// shop.qabul("suv", 2)









//========= MIT TASK-B ========

// function countDigits(digits){
//     let count = 0;
//     for (const i of digits){
//         if(i>=0 && i<=9){
//             count++
//         }
//     }
//     return count;
// }
// console.log(countDigits("kahid829376"))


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