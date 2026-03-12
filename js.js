function showMessage(){
    console.log("Добро пж")
}

showMessage()
showMessage() 


function greetuser(name){
    console.log(`Добрый ден,Ali , ${name}`)
}

greetuser("Ali")
greetuser("Ali")


 function showAge(age){
    console.log(`mne ${age} let`)
 }
  

showAge("13")
showAge("13")
showAge("13")




let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

function findEvenNumbers(array) {
    let even = []
     
    if (num % 2 === 0) {
        even.push(num)
    }

 
   return even
}

 












 
 let  = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

function findEvenNumbers(array) {
    let even = []
    for (let num in array) {
        if  (num % 2 === 0) {
            even.push(num)
        }
    }
    return even
}

console.log(findEvenNumbers(numbers))

function findEvenNumbers(array){
    let big_numbers = []
    for (let i = 0; i <= array.length; i++) {
        if (array[i] > 5) {
            big_numbers.push(array[i])
        }
    }
    return big_numbers
}
 console.log(findEvenNumbers(numbers))



 

function squareArea(a) {
  return a * a;
}

console.log(squareArea(7))











function checkNumber(num) {
  if (num === 10) {
    console.log("Правильно");
  } else {
    console.log("Неправильно");
  }
}

checkNumber(70);


function checkEven(num) {
  if (num % 2 === 0) {
    console.log("Чётное число");
  } else {
    console.log("Нечётное число");
  }
}

checkEven(7);


function checkPassword(password) {
  if (password === "201301") {
    console.log("Доступ разрешён");
  } else {
    console.log("Неверный пароль");
  }
}

checkPassword("201301");







 










 


