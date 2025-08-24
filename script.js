document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("formStatus").textContent = "Thank you! Your message has been sent.";
  this.reset();
});