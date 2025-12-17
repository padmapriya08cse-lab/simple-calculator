alert("JS connected");

let input = document.querySelector("input");

function addvalue(val) {
    input.value += val;
}

function clearval() {
    input.value = "";
}

function deletecharacter() {
    input.value = input.value.slice(0, -1);
}

function evaluateval() {
    try {
        input.value = eval(input.value);
    } catch {
        input.value = "Error";
    }
}
