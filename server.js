function showRegister(){
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("registerBox").classList.remove("hidden");
}

function showLogin(){
    document.getElementById("registerBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}

/* REGISTER */
function register(){
    const name = regName.value;
    const email = regEmail.value;
    const password = regPassword.value;

    if(!name || !email || !password){
        alert("Fill all fields");
        return;
    }

    localStorage.setItem("dsaUser",
        JSON.stringify({name,email,password})
    );

    alert("Registered successfully!");
    showLogin();
}

/* LOGIN */
function login(){
    const email = loginEmail.value;
    const password = loginPassword.value;

    const user = JSON.parse(localStorage.getItem("dsaUser"));

    if(user && email===user.email && password===user.password){
        localStorage.setItem("isLoggedIn","true");
        showUserPanel();
    }else{
        alert("Invalid login");
    }
}

/* LOGOUT */
function logout(){
    localStorage.removeItem("isLoggedIn");
    location.reload();
}

/* SHOW USER */
function showUserPanel(){
    const user = JSON.parse(localStorage.getItem("dsaUser"));
    loginBox.classList.add("hidden");
    registerBox.classList.add("hidden");
    userBox.classList.remove("hidden");
    welcomeUser.innerText = "Welcome 👋 " + user.name;
}

/* CHECK LOGIN */
if(localStorage.getItem("isLoggedIn")==="true"){
    showUserPanel();
}
