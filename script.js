const display = document.getElementById("display");

function ShowDisplay(input) {
    display.value += input;
}

function ClearDisplay() {
    display.value = "";
}

function DeleteDisplay() {
    display.value = display.value.slice(0, -1);
}

function CalculateDisplay() {
    //    try {
    //     display.value = eval(display.value)
    // } catch (error) {
    //     display.value = "Error!";
    // }

    try {
        display.value = "Htut Htut A Yuu 🤪";
    } catch (error) {
        display.value = "Error!";
    }

}