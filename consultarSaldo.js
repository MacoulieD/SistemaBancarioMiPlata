//CONSULTAR SALDO
function consultarSaldo(){
    let user = JSON.parse(localStorage.getItem("user"));
    if(user && user.initialBalance !== undefined){
        alert("Su saldo actual es: " + user.initialBalance);
        console.log("Su saldo actual es: " + user.initialBalance);
    } else {
        alert("No se encontró información de saldo para el usuario.");
        console.log("No se encontró información de saldo para el usuario.");
    }
}
//LLAMADA A LA FUNCION
console.log("¡Bienvenido a la consulta de saldo!");
consultarSaldo();
transactionMenu();