//FUNCION REGISTRO DE USUARIOS

function userRegister(){
    let id=prompt("id: ")
    let username = prompt("Usuario: ");
    let email = prompt("Correo: ");
    let password = prompt("Clave: ");
    let repeatpaswword = prompt("Repetir clave");
    //VALIDACION DE CONTRASEÑA
    
    //REPETIR CICLO HASTA QUE LAS CONTRASEÑAS COINCIDAN
    while(repeatpaswword != password){
        alert("Error, la contraseña no coincide con la repetición, por favor intente de nuevo");
        password = prompt("clave: ");
        repeatpaswword = prompt("Repetir clave: ");
    }
    //CREACION DE OBJETO USUARIO
    let user = {
        id: id,
        username: username,
        email: email,
        password: password
        
    };
    console.log(user);
}
//LLAMADA A LA FUNCION 
console.log("¡Registro exitoso! Bienvenido al registro de usuarios");
userRegister();
