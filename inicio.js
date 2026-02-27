//FUNCION INICIO DE SESION

function userLogin(){
    let username = prompt("Usuario: ");
    let password = prompt("Clave: ");
    //VALIDACION DE DATOS, VISUALIZAR LOS 3 INTENTOS Y/O BLOQEO DE USUARIO
    let attempts = 0;
    const maxAttempts = 3;
    //REPETIR CICLO HASTA QUE LOS DATOS SEAN CORRECTOS O SE ALCANCE EL NÚMERO MÁXIMO DE INTENTOS
    
    while(username != "andres" || password != "123"){
        attempts++;
        if(attempts >= maxAttempts){
            alert("Cuenta bloqueada por 24 horas comunícate con tu banco para más información.");
            console.log("Cuenta bloqueada por 24 horas comunícate con tu banco para más información.");
            break;
        }
        alert("Error, datos incorrectos. Intento " + attempts + " de " + maxAttempts);
        username = prompt("Usuario: ");
        password = prompt("Clave: ");
    }
    //SI LOS DATOS SON CORRECTOS, MOSTRAR MENSAJE DE BIENVENIDA
    if(username === "andres" && password === "123"){
        alert("¡Inicio de sesión exitoso!");
        console.log("¡Inicio de sesión exitoso!");
    }
}
//LLAMADA A LA FUNCION 
console.log("¡Bienvenido al inicio de sesión!");
userLogin();