
let correctUser = "Magic";
let correctPass = "Bus";

function login(){

let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;

if(user === correctUser && pass === correctPass){

document.getElementById("message").textContent = "Login successful, thanks for info!";

}
else{

document.getElementById("message").textContent = "Thanks for your info but try user: Magic, pass: Bus";

}

}