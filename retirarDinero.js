//FUNCIONPARA RETIRAR DINERO DE LA CUENTA AL FINALIZAR EL RETIRO, VOLVER AL MENU DE TRANSACCIONES
function retirarDinero(){
    let userData = JSON.parse(localStorage.getItem("user"));
    let amountToWithdraw = parseFloat(prompt("Ingrese el monto a retirar: "));
    if(isNaN(amountToWithdraw) || amountToWithdraw <= 0){
        alert("Monto no válido, por favor ingrese un número positivo.");
        return;
    }
    if(amountToWithdraw > userData.initialBalance){
        alert("Fondos insuficientes, su saldo actual es: " + userData.initialBalance);
        return;
    }
    userData.initialBalance -= amountToWithdraw;
    localStorage.setItem("user", JSON.stringify(userData));
    alert("Retiro exitoso, su nuevo saldo es: " + userData.initialBalance);
    console.log("Retiro exitoso, su nuevo saldo es: " + userData.initialBalance);
}
//LLAMADA A LA FUNCION
console.log("¡Bienvenido al retiro de dinero!");
retirarDinero();
transactionMenu();
