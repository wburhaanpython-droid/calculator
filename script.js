const display = document.getElementById("display");
let start_new_number = false;
let current_operation = "";
let memory = 0;

document.getElementById("btn1").onclick=function() {

            if (start_new_number === true) {
        display.value = "";
        start_new_number = false;
    }
    display.value += "1";
}

document.getElementById("btn2").onclick=function() {

            if (start_new_number === true) {
        display.value = "";
        start_new_number = false;
    }
    display.value += "2";
}

document.getElementById("btn3").onclick=function() {

            if (start_new_number === true) {
        display.value = "";
        start_new_number = false;
    }
    display.value += "3";
}

document.getElementById("btn4").onclick=function() {

            if (start_new_number === true) {
        display.value = "";
        start_new_number = false;
    }
    display.value += "4";
}

document.getElementById("btn5").onclick=function() {

            if (start_new_number === true) {
        display.value = "";
        start_new_number = false;
    }
    display.value += "5";
}

document.getElementById("btn6").onclick=function() {

        if (start_new_number === true) {
        display.value = "";
        start_new_number = false;
    }
    display.value += "6";
}

document.getElementById("btn7").onclick=function() {

            if (start_new_number === true) {
        display.value = "";
        start_new_number = false;
    }
    display.value += "7";
}

document.getElementById("btn8").onclick=function() {

            if (start_new_number === true) {
        display.value = "";
        start_new_number = false;
    }
    display.value += "8";
}

document.getElementById("btn9").onclick=function() {

            if (start_new_number === true) {
        display.value = "";
        start_new_number = false;
    }
    display.value += "9";
}

document.getElementById("btn0").onclick=function() {

            if (start_new_number === true) {
        display.value = "";
        start_new_number = false;
    }
    display.value += "0";
}

document.getElementById("btnPlus").onclick=function() {
    current_operation = "+";
    display.value += "+";
    start_new_number = false;
}       

document.getElementById("btnMultiply").onclick=function() {
    current_operation = "×";
    display.value += "×";
    start_new_number = false;
}

document.getElementById("btnMinus").onclick=function() {
    current_operation = "−";
    display.value += "−";
    start_new_number = false;
}
document.getElementById("BTNEQUAL").onclick=function() {
    if (!current_operation) {
        return;
    }
    let numbers = display.value.split(current_operation);
    let first = Number(numbers[0]);
    let second = Number(numbers[1]);
    let result;
    if (current_operation === "+") {
        result = first + second;
    }
    else if (current_operation === "−") {
        result = first - second;
    }
    else if (current_operation === "×") {
        result = first * second;
    }
    else if (current_operation === "÷") {
        result = first / second;
    }
    display.value = result;
    start_new_number = true;
    current_operation = "";   
}

document.getElementById("btnDivide").onclick=function() {
    current_operation = "÷";
    display.value += "÷";
    start_new_number = false;
}

document.getElementById("btnClear").onclick=function() {
    display.value = "0";
    start_new_number = true;
}

document.getElementById("btnMem+").onclick=function() {
    memory = display.value;
}

document.getElementById("btnMem-").onclick=function() {
    memory = 0;
}

document.getElementById("btnMemRC").onclick=function() {
    display.value += memory;
}

document.getElementById("btnDot").onclick=function() {
    if (display.value.includes(".")) {
        return;
    }
    display.value += ".";
}

document.getElementById("btnBackspace").onclick=function() {
    display.value = display.value.slice(0, -1);
    if (display.value === "") {
        display.value = "0";
    }
}