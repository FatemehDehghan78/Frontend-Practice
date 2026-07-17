// somethings that I learned today:
//Nan:
// console.log("Fatemeh"/2);

//Number Methods:
//1)toString
// const number=12;
// const string=number.toString();
// console.log(string);

//2)toFixed
// const number = 12.53647852;
// const fixed = number.toFixed(3);
// console.log(fixed);

//3)Number
// const string="50";
// console.log(Number(string));

//4)parseInt
// const string = "12.53647852";
// const number=parseFloat(string);
// console.log(number);

//5)parseFloat

//String Methode:
//1)length
//2)indexOf
//3)charAt
//4)toLowerCase
//5)toUpperCase
//6)split
//7)includes
//8)replace
//9)concat
//10)trim
//11)slice
//12)substring
//13)substr




// const fullStack=[
//     ["html","css","js","react"],
//     ["node","express","mongodb"],
// ];
// console.log(fullStack);
// const[Frontend,Backend]=fullStack;
// console.log(Frontend,Backend);



const email="fatemeh.dehghan@gmail.com";
emailSplit=email.split("@");
const name=emailSplit[0];
console.log(name);