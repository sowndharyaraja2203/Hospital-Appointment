
const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first!");
    window.location.href = "login.html";
}
const selectedDoctor = localStorage.getItem("selectedDoctor");

if (selectedDoctor) {
    document.getElementById("doctor").value = selectedDoctor;
}

const appointmentForm = document.getElementById("appointmentForm");

appointmentForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const doctor = document.getElementById("doctor").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const problem = document.getElementById("problem").value.trim();

    try {

        const response = await fetch("http://localhost:5000/api/appointments", {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

                "Authorization": `Bearer ${token}`

            },

            body: JSON.stringify({

                name,
                doctor,
                date,
                time,
                problem

            })

        });

        const data = await response.json();

        if (response.ok) {

            alert("Appointment Booked Successfully!");

            localStorage.removeItem("selectedDoctor");

            window.location.href = "myappointments.html";

        } else {

            alert(data.message);

        }

    } catch (err) {

        console.log(err);

        alert("Server Error!");

    }

});
document.getElementById("logout").addEventListener("click", function(e){

    e.preventDefault();

    localStorage.clear();

    window.location.href="login.html";

});