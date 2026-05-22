function register(){
    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    if(!name || !email || !password){
        alert("Please fill all fields");
        return;
    }

    const user = { name, email, password };
    localStorage.setItem("dsaUser", JSON.stringify(user));

    alert("Registration successful!");
    window.location.href = "login.html";
}

function login(){
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const storedUser = JSON.parse(localStorage.getItem("dsaUser"));

    if(!storedUser){
        alert("No user found, please register");
        return;
    }

    if(email === storedUser.email && password === storedUser.password){
        alert("Login successful!");
        window.location.href = "index.html";
    }else{
        alert("Invalid email or password");
    }
}
