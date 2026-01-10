function dispMessage() {
    /*alert("Hello");
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    if (email === "john@gmail.com" && password === "12345") {
        lblmessage.innerHTML = "Welcome John";
    } else {
        lblmessage.innerHTML = "Create an account";
    }
    var password=document.getElementById("password").value;
    var confirmPassword=document.getElementById("confirmPassword").value;
    if(password===confirmPassword){
        lblmessage.innerHTML="Registered Successfully";
    }else{
        lblmessage.innerHTML="Password Mismatch!! Retry";
    }*/
   lblmessage.innerHTML = "Welcome";
}

function showlogin() {
    let str=`<div class="l-box" align="center">
        <h2 align="center">Login</h2>
        
        <p> <input type="text" id="email" placeholder="Email"/></p>
        <p> <input type="password" id="password" placeholder="Password"/></p>
        <p><button class="login-btn" onclick="check()">Login</button></p>
        <hr color="black"/>
        <p>New User?</p>
        <p><button class="register-btn" onclick="register()">Register</button></p>
        <br/>
        <p><label id="lblmessage"></label></p>
    </div>`
    root.innerHTML=str;
}
function register(){
    let str=`<div class="l-box" align="center">
        <h2 align="center">Register</h2>
        <p> <input type="text" id="username" placeholder="Username"/></p>
        <p> <input type="text" id="email" placeholder="Email"/></p>
        <p> <input type="password" id="password" placeholder="Password"/></p>
        <p> <input type="password" id="confirmPassword" placeholder="Confirm Password"/></p>
        <p><button class="register-btn" onclick="adduser()">Register</button></p>
        <hr color="black"/>
        <p>have an account?</p>
        <p><button class="login-btn" onclick="showlogin()">Login</button></p>
        <br/>
        <p><label id="lblmessage"></label></p>
    </div>`
    root.innerHTML=str;
}
let users=[];
function adduser(){
    let name=document.getElementById("username").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let user={Name:name,Email:email,Password:password};
    users.push(user);
    showlogin();
    console.log(users);
}
function check(){
    let lemail=document.getElementById("email").value;
    let lpassword=document.getElementById("password").value;
    let f=0;
    for(let i=0;i<users.length;i++){
        if(lemail===users[i].Email){
        f=1;
        if(lpassword===users[i].Password){
            lblmessage.innerHTML="Welcome";
            window.open("https://google.com")
        }
        else{
            lblmessage.innerHTML="Incorrect Password";
        }
    }
}
    if(f==0){
        lblmessage.innerHTML="Email/Password Incorrect"
    }
}