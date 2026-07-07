
const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first!");
    window.location.href = "login.html";
}

async function loadAppointments() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/appointments",
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const appointments = await response.json();

        const container = document.getElementById("appointmentsList");

        container.innerHTML = "";

        if (!response.ok) {
            container.innerHTML = `<p>${appointments.message}</p>`;
            return;
        }

        if (appointments.length === 0) {

            container.innerHTML = `
                <div class="dashboard-card">
                    <h3>No Appointments Found</h3>
                    <p>You haven't booked any appointments yet.</p>
                </div>
            `;

            return;
        }

        appointments.forEach(app => {

            const card = document.createElement("div");

            card.className = "dashboard-card";

            card.innerHTML = `
                <h3>${app.doctor}</h3>
                <p><strong>Patient:</strong> ${app.name}</p>
                <p><strong>Date:</strong> ${app.date}</p>
                <p><strong>Time:</strong> ${app.time}</p>
                <p><strong>Problem:</strong> ${app.problem}</p>
            `;

            container.appendChild(card);

        });

    } catch (error) {

        console.error(error);

        alert("Server Error!");

    }

}

loadAppointments();

document.getElementById("logout").addEventListener("click", function (e) {

    e.preventDefault();

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("selectedDoctor");

    window.location.href = "login.html";

});