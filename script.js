const loginForm = document.getElementById("login-form");
const sucess = document.getElementById("success-message");

loginForm.addEventListener("submit",function(e){
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === "Mondongo" && password === "Tacosdecabeza"){
        sucess.style.display = "block";
        sucess.textContent = "Login Exitoso"
    }else{
        alert("Usuario o contraseña no validos")
    }
})