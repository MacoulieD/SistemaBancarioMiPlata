//MENU DE TRANSACCIONES: RETIRAR, SOLCULTAR SALDO, CONSIGNAR, CONSULTAR MOVIMIETOS, SALIR
function menuTransacciones(){
    let option = prompt("Transaccion vas a realizar : \n1. Retirar \n2. Consultar saldo \n3. Consignar \n4. Consultar movimientos \n5. Salir");
    switch(option){
        case "1":
            alert("Opción: Retirar");
            userRegister();
            break;
        case "2":
            alert("Opción: Consultar saldo");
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
            menuTransacciones();
    }
}
//LLAMADA A LA FUNCION 
console.log("¡Bienvenido al menú de transacciones!");
menuTransacciones();
