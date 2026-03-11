const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let user = PARAMS.get("user");
    document.getElementById("greetings").innerText = `Hello, ${user}!`;

    let pencil = PARAMS.get("pencil");
    document.getElementById("pencil").innerText = `You ordered ${pencil} pencil/s`;

    let ballpen = PARAMS.get("ballpen");
    document.getElementById("ballpen").innerText = `You ordered ${ballpen} ballpen/s`;

    let total = (pencil*10) + (ballpen*15);
    document.getElementById("total").innerText = `The total will be ${total} pesos`;

    let money = PARAMS.get("money");
    document.getElementById("money").innerText = `You have ${money} pesos`;

    let change = (money-total);
    if (money>=total){
        output=total;
    }
    else{
         alert ("You don't have enough money")
    }

    document.getElementById("change").innerText = `Your change is ${change} pesos`;


}
