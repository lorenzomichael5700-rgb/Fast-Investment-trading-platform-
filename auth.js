Js
let isLogin = true;

const form = document.getElementById("auth-form");

document.getElementById("toggle").onclick = () => {
    isLogin = !isLogin;
    document.getElementById("title").innerText = isLogin ? "Login" : "Register";
};

form.onsubmit = (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (isLogin) {

        const user = JSON.parse(localStorage.getItem(username));

        if (user && user.password === password) {
            localStorage.setItem("loggedIn", username);
            window.location.href = "dashboard.html";
        } else {
            alert("Wrong login details");
        }

    } else {

        if (localStorage.getItem(username)) {
            alert("User exists");
            return;
        }

        localStorage.setItem(username, JSON.stringify({
            password,
            balance: 100,
            verified: false,
            transactions: []
        }));

        alert("Registered! Now login");
        isLogin = true;
    }
};