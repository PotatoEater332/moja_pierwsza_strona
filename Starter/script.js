"use strict";

let passwordInput = document.getElementById("password-input");
let checkButton = document.getElementById("check-btn");
let message = document.getElementById("message");
let secret = document.getElementById("secret");


checkButton.addEventListener("click",function(){
    let password = passwordInput.value;

    if(password === "kluczPSD65"){
        message.textContent = "Zamek otwarty!";
        secret.classList.remove("hidden");
        document.classList.remove("hidden");
        document.body.classList.add("granted")
    }else{
        message.textContent = "Zły klucz!";
        document.body.classList.add("denied");
    }
});

