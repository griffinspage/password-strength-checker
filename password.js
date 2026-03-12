function checkPassword(){

    let password = document.getElementById("password").value;

    let result = document.getElementById("result");

    let lengthRule = document.getElementById("length");
    let capitalRule = document.getElementById("capital");
    let specialRule = document.getElementById("special");

    let strong = true;

    // Check length
    // NOTE:used AI for the ticks and X's i.e the images
    if(password.length >= 11){
        lengthRule.textContent = "✅ Minimum 11 characters";
    }else{
        lengthRule.textContent = "❌ Minimum 11 characters";
        strong = false;
    }

    // Check capital letter
    let capitalPattern = /[A-Z]/;

    if(capitalPattern.test(password)){
        capitalRule.textContent = "✅ Contains a capital letter";
    }else{
        capitalRule.textContent = "❌ Contains a capital letter";
        strong = false;
    }

    // Check special character
    let specialPattern = /[!@#$%^&*(),.?":{}|<>]/;

    if(specialPattern.test(password)){
        specialRule.textContent = "✅ Contains a special character";
    }else{
        specialRule.textContent = "❌ Contains a special character";
        strong = false;
    }

    // Final result
    if(strong){
        result.textContent = "Strong Password ✔";
        result.style.color = "green";
    }else{
        result.textContent = "Weak Password ✖";
        result.style.color = "red";
    }

}