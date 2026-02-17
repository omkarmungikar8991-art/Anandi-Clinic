    import { database } from "./firebase-config.js";
import { ref, push } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const form = document.getElementById("appointmentBookingForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const service = document.getElementById("service").value;
    const appointmentDate = document.getElementById("appointmentDate").value;
    const message = document.getElementById("message").value;

    push(ref(database, "appointments"), {
        fullName: fullName,
        phone: phone,
        email: email,
        service: service,
        appointmentDate: appointmentDate,
        message: message,
        bookedAt: new Date().toLocaleString()
    });

    alert("Appointment Booked Successfully ✅");

    form.reset();
});
