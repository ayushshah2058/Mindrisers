
// // let input =+ prompt("First Number")
// // let operator = prompt("Operator")
// // let secondInput =+ prompt("Second Number")
// // let result="";


// function calculator(input,operator,secondInput){
//     if (operator === "+"){
//         result = input + secondInput
//         console.log(result)
//     }
// }


const display = document.getElementById("display")

function appendToDisplay(input){
    display.value += input
}

function clearDisplay(){
    display.value = ""
}

function calculate(){
    display.value =eval(display.value)
}