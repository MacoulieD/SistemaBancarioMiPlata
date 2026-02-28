//FUNCION INICIO DE SESION LLAMANDO AL LOCALSTORAGE PARA VALIDAR USUARIO Y CONTRASEÑA

function userLogin(){
    let userData = JSON.parse(localStorage.getItem("user"));
    let username = prompt("Usuario: ");
    let password = prompt("Clave: ");
    //VALIDACION DE DATOS, VISUALIZAR LOS 3 INTENTOS Y/O BLOQEO DE USUARIO
    let attempts = 0;
    const maxAttempts = 3;
    //REPETIR CICLO HASTA QUE LOS DATOS SEAN CORRECTOS O SE ALCANCE EL NÚMERO MÁXIMO DE INTENTOS
    //SI EL USUARIO NO EXISTE, MOSTRAR MENSAJE DE ERROR Y PERMITIR REGISTRARSE
    if(!userData.username || !userData.password){
        alert("Usuario no encontrado, por favor regístrate para crear una cuenta.");
        console.log("Usuario no encontrado, por favor regístrate para crear una cuenta.");
        userRegister();
        return;
    }
    //SI LOS DATOS SON INCORRECTOS, MOSTRAR MENSAJE DE ERROR Y CONTAR LOS INTENTOS
    while(username != userData.username || password != userData.password){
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
    if(username === userData.username && password === userData.password){
        alert("¡Inicio de sesión exitoso!");
        console.log("¡Inicio de sesión exitoso!");
    }
    

}
//LLAMADA A LA FUNCION 
console.log("¡Bienvenido al inicio de sesión!");
userLogin();