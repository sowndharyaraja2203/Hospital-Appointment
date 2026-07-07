app.get("/api/appointments", authMiddleware, async (req, res) => {

    try {

        const appointments = await Appointment.find({

            user: req.user.username

        });

        res.json(appointments);

    } catch (err) {

        res.status(500).json({

            message: "Server Error"

        });

    }

});