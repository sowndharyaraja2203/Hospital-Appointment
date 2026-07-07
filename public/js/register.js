const registerForm = document.querySelector(".form-box");

registerForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const username = document.querySelector('input[type="text"]').value.trim();
    const password = document.querySelector('input[type="password"]').value.trim();

    if (!username || !password) {
        alert("Please fill all fields.");
        return;
    }

    try {

        const response = await fetch("http://localhost:5000/api/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username,
                password
            })

        });

        const data = await response.json();

        if (response.ok) {

            alert("Registration Successful!");

            window.location.href = "login.html";

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error(error);
        alert("Server Error!");

    }

});