const display = document.getElementById("display");

/* Append Values */

function appendValue(value){

    display.value += value;

}

/* Clear Display */

function clearDisplay(){

    display.value = "";

}

/* Delete Last Character */

function deleteLast(){

    display.value = display.value.slice(0, -1);

}

/* Calculate Result */

function calculate(){

    try{

        display.value = eval(display.value);

    }

    catch{

        display.value = "Error";

    }

}

/* Keyboard Support */

/* Keyboard Support */

document.addEventListener("keydown", (e) => {

    const key = e.key;

    /* Numbers */

    if(key >= '0' && key <= '9'){

        appendValue(key);

    }

    /* Operators */

    else if(
        key === '+' ||
        key === '-' ||
        key === '*' ||
        key === '/' ||
        key === '.' ||
        key === '%'
    ){

        appendValue(key);

    }

    /* Equal or Enter */

    else if(key === 'Enter' || key === '='){

        e.preventDefault();

        calculate();

    }

    /* Backspace */

    else if(key === 'Backspace'){

        deleteLast();

    }

    /* Escape */

    else if(key === 'Escape'){

        clearDisplay();

    }

});