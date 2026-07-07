
const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first!");
    window.location.href = "login.html";
}

const buttons = document.querySelectorAll(".doctor-card button");

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const doctorName = button.parentElement.querySelector("h3").innerText;

        localStorage.setItem("selectedDoctor", doctorName);

        window.location.href = "appointment.html";

    });

});
document.getElementById("logout").addEventListener("click", function (e) {

    e.preventDefault();

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("selectedDoctor");

    window.location.href = "login.html";

});