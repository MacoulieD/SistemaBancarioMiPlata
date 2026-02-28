//MENU DE TRANSACCIONES: RETIRAR, SOLCULTAR SALDO, CONSIGNAR, CONSULTAR MOVIMIETOS, SALIR
function transactionMenu(){
    let option = prompt("Transaccion vas a realizar : \n1. Retirar \n2. Consultar saldo \n3. Consignar \n4. Consultar movimientos \n5. Salir");
    switch(option){
        case "1":
            alert("Opción: Retirar");
            retirarDinero();
            break;
        case "2":
            alert("Opción: Consultar saldo");
            consultarSaldo();
            break;
        case "3":
            alert("Opción: Consignar");
            break;
        case "4":
            alert("Opción: Consultar movimientos");
            break;
        case "5":
            alert("Saliendo del sistema...");
            break;
        default:
            alert("Opción no válida, por favor seleccione una opción del 1 al 5. ITENTA DE NUEVO");
            transactionMenu();
    }
}
//LLAMADA A LA FUNCION 
console.log("¡Bienvenido al menú de transacciones!");
transactionMenu();
