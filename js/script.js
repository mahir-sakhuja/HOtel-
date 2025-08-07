// Contact Form Handler
document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");
  const formMsg = document.getElementById("formMessage");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      formMsg.textContent = "Thank you! We'll get back to you shortly.";
      contactForm.reset();
    });
  }

  // Booking Form Handler
  const bookingForm = document.getElementById("bookingForm");
  const bookingMsg = document.getElementById("bookingMessage");

  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      bookingMsg.textContent = "Booking confirmed! We'll contact you soon.";
      bookingForm.reset();
    });
  }
});
