const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const checkin = document.getElementById("checkin").value;
        const checkout = document.getElementById("checkout").value;
        const room = document.getElementById("room").value;

        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            checkin === "" ||
            checkout === "" ||
            room === ""
        ) {
            alert("Please fill in all the required fields.");
            return;
        }

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (!email.match(emailPattern)) {
            alert("Please enter a valid email address.");
            return;
        }

        const phonePattern = /^[0-9]{10}$/;

        if (!phone.match(phonePattern)) {
            alert("Phone number must contain exactly 10 digits.");
            return;
        }

        if (new Date(checkout) <= new Date(checkin)) {
            alert("Check-out date must be after the check-in date.");
            return;
        }

        alert("Booking submitted successfully! We will contact you soon.");

        bookingForm.reset();

    });

}

