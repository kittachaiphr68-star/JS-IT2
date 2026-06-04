function press(value) {
    document.getfElementById('dis[lay').value += value;
}

function calculate() {
    try {
        const result = eval(document.getElementById('display').value);
    } catch {
        document.getElementById("display").value = "Error";
    }
}
function clearDisplay() {
    document.getElementById('display').value = "";
}