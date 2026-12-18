const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

function setError(fieldName, message) {
  const el = document.querySelector(`.error-msg[data-for="${fieldName}"]`);
  if (el) el.textContent = message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let isValid = true;
  feedback.textContent = "";

  if (name.length < 2) {
    setError("name", "Please enter at least 2 characters.");
    isValid = false;
  } else {
    setError("name", "");
  }

  if (!emailPattern.test(email)) {
    setError("email", "Please enter a valid email address.");
    isValid = false;
  } else {
    setError("email", "");
  }

  if (message.length < 10) {
    setError("message", "Please enter at least 10 characters.");
    isValid = false;
  } else {
    setError("message", "");
  }

  if (!isValid) return;

  feedback.textContent = "Message validated and ready! (Connect a form service to send live emails.)";
  form.reset();
});