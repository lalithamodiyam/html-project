document.getElementById("registrationform").addEventListener("submit",function(e){
    e.preventDefault();
let name = document.getElementById("name").Value;
let email = document.getElementById("email").Value;
let password = document.getElementById("password").Value;
let confirmpassword = document.getElementById("confirmpassword").Value;
let message = document.getElementById("message");
 if(name==" "||email==" "||password==" "){
message.innerHTML="password must be atleast 6 characters";
return;
 }
 if(password != confirmpassword){
message.innerHTML="password donot match";
return;
 }
message.style.color="green";
message.innerHTML="register successfully!";
});