// var userInp = +prompt("Enter your age")

// if (userInp >= 12) {
// document.write(`Child`)
// }
// else if(userInp >= 19 || userInp <= 13) {
//     document.write(`Teenager`)
// }
// else if(userInp >= 59 || userInp <= 20) {
//     document.write(`Adult`)
// }
// else if(userInp >= 60) {
//     document.write(`Senior Citizen`)
// }
// else if(userInp == '' || userInp <= 0 || isNaN(userInp)) {
//     document.write(`Invalid Input`)
// }





















// var userInp = +prompt("Enter a number")

// if (userInp == '' || userInp < 0 || isNaN(userInp)) {
//     document.write(`Invalid Input`)
// }
// else if (userInp % 2 == 0) {
//     document.write(`Even`)
// }
// else {
//     document.write(`Odd`)
// }




















// var userInp = +prompt("Enter a number")

// if (userInp == '' || isNaN(userInp)) {
//     document.write(`Invalid Input`)
// }
// else if(userInp > 0) {
//     document.write(`Positive`)
// }
// else if(userInp < 0) {
//     document.write(`Negative`)
// }
// else if (userInp == 0) {
//     document.write(`Zero`)
// }



























// var userInp = prompt("Enter a letter")
// let pattern = /^[a-zA-Z]+$/;                // /^[a-zA-Z]+$/: Yeh ek Regular Expression hai.
//                                             // ^ ka matlab hai shuruat se.
//                                             // [a-zA-Z] ka matlab hai sirf choti aur badi ABC.
//                                             // + ka matlab hai ke kam az kam ek letter hona chahiye.
//                                             // $ ka matlab hai aakhir tak.
//                                             // .test(userInp): Yeh function check karta hai ke aapka input is pattern se match karta hai ya nahi.
//                                             // ! (Not Operator): Humne ! isliye lagaya taake agar match na ho (yani special character ho), tab "Invalid Input" show ho.


// if (userInp == '' || !pattern.test(userInp)){
//     document.write(`Invalid Input`)
// }
// else if(userInp == 'a' || userInp == 'e' || userInp == 'i' || userInp == 'o' || userInp == 'u' || userInp == 'A' || userInp == 'E' || userInp == 'I' || userInp == 'O' || userInp == 'U') {
//     document.write(`Vowel`)
// }
// else {
//     document.write(`Consonant`)
// }


























// var userFirstinp = +prompt("Enter first number")
// var userOperator = prompt(`Enter operator \b (+ , - , * , /)`)
// var userSecondinp = +prompt("Enter second number")

// if(userFirstinp == "" || userOperator == "" || userSecondinp == "" || isNaN(userFirstinp) || isNaN(userSecondinp)){
//     document.write(`Invalid Input`)
// }
// else if(userOperator == '+'){
//     document.write(userFirstinp + userSecondinp)
// }
// else if(userOperator == '-'){
//     document.write(userFirstinp - userSecondinp)
// }
// else if(userOperator == '*'){
//     document.write(userFirstinp * userSecondinp)
// }
// else if(userOperator == '/'){
//     if(userSecondinp == 0){
//         document.write(`Denominator Error`)
//     }
//     else {
//         document.write(userFirstinp / userSecondinp)
//     }
// }
// else {
//     document.write(`Invalid Input`)
// }




























// var userInp = prompt(`Year likho`)

// if (userInp == "" || isNaN(userInp)){
//     document.write(`Invalid Input`)
// }
// else if(userInp % 4 == 0 && userInp % 100 != 0 || userInp % 400 == 0){
//     document.write(`Leap Year`)
// }
// else {
//     document.write(`Not a Leap Year`)
// }



























// var userInp = +prompt('Enter your marks')

// if (userInp = "" || NaNis(userInp)){
//     document.write(`Invalid Input`)
// }
// else if (userInp >= 100 || userInp <= 90){
//     document.write(`Marks: ${userInp} </br> Grade: A`)
// }
// else if (userInp >= 80 || userInp <= 89){
//     document.write(`Marks: ${userInp} </br> Grade: B`)
// }
// else if (userInp >= 70 || userInp <= 79){
//     document.write(`Marks: ${userInp} </br> Grade: C`)
// }
// else if (userInp >= 60 || userInp <= 69){
//     document.write(`Marks: ${userInp} </br> Grade: D`)
// }
// else if (userInp >= 50 || userInp <= 59){
//     document.write(`Marks: ${userInp} </br> Grade: E`)
// }
// else if (userInp >= 0 || userInp <= 49){
//     document.write(`Marks: ${userInp} </br> Grade: Fail`)
// }



























// var userInp1 = +prompt("Enter your First Number.")
// var userInp2 = +prompt("Enter your Second Number.")
// var userInp3 = +prompt("Enter your Third Number.")

// if (userInp1 > userInp2 && userInp1 > userInp3){
//     document.write(`Numbers: ${userInp1} , ${userInp2} , ${userInp3} </br> Largest number is: ${userInp1}`)
// }
// else if (userInp2 > userInp1 && userInp2 > userInp3){
//     document.write(`Numbers: ${userInp1} , ${userInp2} , ${userInp3} </br> Largest number is: ${userInp2}`)
// }
// else if (userInp3 > userInp1 && userInp3 > userInp2){
//     document.write(`Numbers: ${userInp1} , ${userInp2} , ${userInp3} </br> Largest number is: ${userInp3}`)
// }
// else if (userInp1 == userInp2 && userInp1 == userInp3){
//     document.write(`Numbers: ${userInp1} , ${userInp2} , ${userInp3} </br> All numbers are equal`)
// }
// else{
//     document.write(`Enter a valid number.`)
// }


























// var userName = prompt("Enter your Name.")
// var userPass = prompt("Enter your Password.")

// var userRealname = "admin"
// var userRealpass = "12345"

// if (userName == "" || userPass == ""){
//     document.write(`Please enter all details.`)
// }
// else if (userName == userRealname && userPass == userRealpass){
//     document.write(`Welcome ${userName}`)
// }
// else if (userName != userRealname && userPass != userRealpass){
//     document.write(`incorrect Credentials`)
// }