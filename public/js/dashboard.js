const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

const user = JSON.parse(localStorage.getItem("user"));

if (user) {
    document.getElementById("welcome").innerText =
        "Welcome, " + user.username;
}

document.getElementById("logout").addEventListener("click", function (e) {
    e.preventDefault();

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("selectedDoctor");

    window.location.href = "login.html";
});