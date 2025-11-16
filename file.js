//  ARITHMATIC OPERATIONS

 // Addition
 let a =10;
 let b =9;
 console.log("a+b =",a+b)





 // Substraction
 let c = 9;
 let d = 5;
 console.log("c-d =",c-d)






 // Multiplication
 let e = 12;
 let f = 4;
 console.log("e*f =",e*f)







 // Division
 let g= 20;
 let h=  10;
 console.log("g/h =",g/h)








// // Modulus
 let i =5;
 let j =2;
 console.log("i % j =",i % j)








// // Exponentiation
 let k =12;
 let L = 3;
 console.log("k ** L =",k **L)









//  UNIARY OPERAATORS
//  Increment , decrement
let m = 5;
let n = 6;
 m= m+1;
 m ++;
 console.log("m + 1 = ", m)
 n = n-1;
 n --;
 console.log(" n - 1 =",n)









// POSTFIX AND PREFIX
let o = 10;
 let p = 5;
 console.log("o++ =",o++)
 console.log("o =",o)
console.log("--p =",--p)








 // ASSIGMENT OPERATORS 
 let q = 5;
 let r = 4;
 q **= 5
console.log("q  =",q)
 console.log("q  =",q)
 console.log("q =  ",q)









 // COMPARISION OPERATORS
 // EQUAL TO ,,,,COMPARE STRING AND NUMBER 
 let s = 4;
 let t = 9;
 console.log("s == t =",s == t)
 console.log("s != t =",s != t )








 // EQUAL TO VALUE AND DATA TYPE  ,,, NO COMPARISION FOR STRING AND NUMBERS 
 let u = 8;
 let v = "9";
 console.log("u === v =",u ===v)
 console.log("u !== v =",u !==v)








 // LES THEN GREATER THEN 
 let w =7;
 let x = 3;
 console.log("7 > 3 =",w > x )
 console.log("7 < 3 =", w < x)
 console.log("7 >= 3 =", w >= x)
 console.log("7 <= 3 =", w <= x)











 // LOGICAL OPERATORS 
 let y = 5 ;
 let z = 8;
  console.log(y < z && z === 8)
  console.log(y > z && z === 8)
//   OR LOGICA OPERATION
  console.log(y > z || z === 8)
 console.log(y > z || z ===9)
//  LOGICAL NOT 
 console.log("y =", !(y ===5))
 console.log("y =", !(y <2))











 // CONDITIONAL STATEMENT 
 let mode  = "Dark";
 let color;
 if(mode === "Dark") {
     color = "Black";
 }
 if(mode === "light") {
     color = "White";
 }
 console.log(color);









 // IF ELSE STATEMENT 
 let theme = "Light";
 let Color;
 if( theme === "dark") {
     Color = "black";
 }
 else{
     Color =" white"
 }
console.log(Color)









 // if else

     let num = 10;
     if (num %2 ===0) {
         console.log("Even Number ")
     }
     else{
         console.log("Odd Number")
     }
    console.log(num %2 ===0)









//     // ELSE IF 
     let weather = "grey";
     let cOlor;
    if(weather === "dark") {
         cOlor= "black";
     } else if(weather === "light") {
         cOlor = "white";
     }
     else if(weather ==="blue") {
         cOlor = "blue";

   }
    else if(weather === "red" ) {
        cOlor = "red";
     }
     else {
         cOlor = "yellow";
     }
     console.log(cOlor);










     // TERNARY OPERATOR 
     let age = 17;
     let result = age >= 18 ? "adult" :" not adult";
  
     console.log(result)








    // PRACTICE
     let Num = prompt("enter a number ");
     if(Num % 5 === 0) {
         console.log("is divided by 5")
     }else {
         console.log("is not divided by 5")
                 }







     // PRACTICE
     let score = 45;
     let grade;
     if(score >= 90 && score <= 100) {
        grade ="A"
     }else if (score >=80 && score <= 89) {
         grade = "B"
     }  else if (score >= 70 && score <= 79) {
         grade ="C"
    }else if (score >= 60 && score <= 69) {
         grade = "D"
     }else if (score >= 50 && score <= 59) {
         grade = "E"
     }else if (score >= 0 && score <= 49) {
         grade ="F"
     }
 console.log("According To Your Score ,Your Grade Is",grade)








 // PRACTICE QUESTIONS 
 let number = prompt("Enter a number ")
  if(number > 100) {
      console.log("The number is greater then 100")
  }else {
      console.log(" The number is not greater then 100")
  }








 // 2nd QUESTION
  let temperature = prompt("Enter the temperature")
  if(temperature >= 30) {
      console.log("It is a hot day ")
  }else{
      console.log("It is cold day")
  }







 // 3rd QUESTION
  let fullName = prompt("Enter your name Ali")
  if(fullName === "Ali") {
      console.log("Welcome ali ")
  }else{
      console.log("your are not Ali")
  }







 // 4th QUESTION
  let num2 = prompt("Enter a number between 0 to 9")
  if(num2 >= 0 && num2 <= 9){
      cconsole.log ("The number is beetween o to 9")
 }else{
      console.log("Thee number is not betwween 0 to 9")
  }







 // 5th QUESTION 
  let ch = prompt("Enter a character upper or lower :").charAt(0);
  if(ch >= 'A' && ch <= 'Z' ) {
      console.log("It is an upper case letter ")

  }else if(ch >= 'a' && ch <= 'z') {
      console.log("It is a lower case letter ")
  }
  else{
      console.log("It is not a letter ")
  }







 // 6th QUESTION
  let numb1 = prompt ("Enter first number");
  let numb2 = prompt ("Enter second number ");
  if(numb1 === numb2){
      console.log("The numbers are equal")
  } else {
      console.log("The numbers are not equal ")
  }







 // 7th QUESTION
  let num3 = prompt (" Enter a number divided by 3") ;
  if( num3 %10 ===0){
      console.log ("The number is multiple of 10")
  }else{
      console.log("The number is not multiple of 10")
  }







 // 8th QUESTION
  let AGE = prompt ("Enter your AGE")
  if (AGE < 13) {
      console.log("you are child")
 } else{
      console.log("you are not child")
  }







 // 9th QUESTION
  let speed = prompt ("Enter your car speed");
  if (speed < 100) {
     console.log("Child")
  }else{
      console.log("Not Child")
  }







 // 10th QUESTION
  let marks = prompt  ("Enter yourr marks ")
  if (marks >= 50) {
       console.log("Pass")
  }else{
      console.log("Fail")
  }








 // 11th QUESTION 
  let nUMBER = prompt ("Enter a number zero or not  ");
      if (nUMBER === 0) {
          console.log("The number is zero ")
      }else{
          console.log("The number is not zero")
   }








 // 12 QUESTION
 let num4 = prompt("Enter a number positive or negative  ");
 if(num4 > 0) {
     console.log("The number is positive")
 }else if(num4 <0){

      console.log("The nummber is negative ")
 }else{
     console.log("The number is zero")
 }






 // 13 QUESTION
 let num5 = prompt ("Enter a nuber check even or odd ");
 if(num5 % 2 ===0) {
     console.log("The number is even")
 }else{
     console.log("The number is odd")
 }






 // 14 QUESTION
 let agE = prompt ("Enter your vote age")
 if(agE >= 18){
     console.log("you are eligible to vote")
 }else{
     console.log("you are not eligible to vote ")
 }








 // 15 QUESTION
 let num6 = prompt ("Enter a divided by 5 ");
 if(num6 % 5 ===0) {
     console.log("The number is divided by 5")
 }else{
     console.log("The number is not divided by 5")
 }







 // 16th QUESTION
 let num7 = prompt ("Enter a admin");
 if(num7 == "admin123"){
     console.log("Access Granted")
 }else{
     console.log("Access  Denied")
 }















// Car
// let car =20;
// if ()