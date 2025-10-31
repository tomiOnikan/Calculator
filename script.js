let equation = null;
let evalNum = "";
let displayNum = "";
let display = 0;
let output;
let cancel;
let operator = "";
let check = true;

setInterval(function(){
    output = document.getElementById("equation").innerText = equation;
    output = document.getElementById("output").innerText = display;
},100);

function AddEquation(z){
    if( !check ){
        clearAll();
        check = true;
    }
    cancel = document.getElementById("delete").style.display = "block";
    cancel = document.getElementById("erase").style.display = "none";
    const num = document.getElementById(z).value;
    console.log(num);
    evalNum = evalNum.concat(num);
    displayNum = displayNum.concat(num);
    display = displayNum;
    console.log(display);
}

function clearAll(){
    evalNum = "";
    displayNum = "";
    equation = null;
    display = 0;
    output = "";
    operator = "";
}

function clearLast(){
    displayNum = displayNum.substring(0,(displayNum.length)-1);
    evalNum = evalNum.substring(0,(evalNum.length)-1);
    display = displayNum;
    console.log(display);
    if(display == ""){
        cancel = document.getElementById("delete").style.display = "none";
        cancel = document.getElementById("erase").style.display = "block";
    }
}

function flipSign(){
    if (displayNum === "") return;

    let match = displayNum.match(/(-?\d+\.?\d*)$/);
    if (match) {
        let number = parseFloat(match[0]);
        let flipped = (-number).toString();
        evalNum = evalNum.slice(0, match.index) + "(" + flipped + ")" ;
        displayNum = displayNum.slice(0, match.index) + "(" + flipped + ")" ;
        display = displayNum;
    }
}

function percentage(){
    evalNum = evalNum.concat("/100");
    displayNum = displayNum.concat("%");
    display = displayNum;
}

function AddOperator(opp){
    switch(opp.value){
        case 'divide':
            operator = "÷";
            evalNum = evalNum.concat("/");
            displayNum = displayNum.concat("÷");
            display = displayNum;
            break;
        case 'multiply':
            operator = "x";
            evalNum = evalNum.concat("*");
            displayNum = displayNum.concat("x");
            display = displayNum;
            break;
        case 'subtract':
            operator = "-";
            evalNum = evalNum.concat("-");
            displayNum = displayNum.concat("-");
            display = displayNum;
            break;
        case 'addition':
            operator = "+";
            evalNum = evalNum.concat("+");
            displayNum = displayNum.concat("+");
            display = displayNum;
            break;
    }
    console.log(operator);
    console.log(display);
    check = true;
}

function equals(){
    cancel = document.getElementById("delete").style.display = "none";
    cancel = document.getElementById("erase").style.display = "block";
    try {
        equation = displayNum;
        let result = eval(evalNum);
        if (Number.isInteger(result)) {
            display = result;
        } else {
            display = parseFloat(result.toFixed(2));
        }
        displayNum = display.toString();
        evalNum = displayNum;
        console.log(display);
        check = false;
    } catch (e) {
        display = "Error";
    }
}
