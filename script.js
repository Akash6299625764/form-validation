const form = document.getElementById("jobForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
  successMsg.textContent = "";

  if (nameInput.value.trim() === "") {
    setError(nameInput, "Name is required");
    valid = false;
  }

  if (emailInput.value.trim() === "") {
    setError(emailInput, "Email is required");
    valid = false;
  } else if (!isValidEmail(emailInput.value)) {
    setError(emailInput, "Enter a valid email address");
    valid = false;
  }

  if (phoneInput.value.trim() === "") {
    setError(phoneInput, "Phone number is required");
    valid = false;
  } else if (!/^[0-9]{10}$/.test(phoneInput.value)) {
    setError(phoneInput, "Enter a 10-digit phone number");
    valid = false;
  }

  if (messageInput.value.trim() === "") {
    setError(messageInput, "Message cannot be empty");
    valid = false;
  }

  if (valid) {
    successMsg.textContent = "Form submitted successfully 🎉";
    form.reset();
  }
});

function setError(input, message) {
  const errorEl = input.parentElement.querySelector(".error");
  errorEl.textContent = message;
}

function isValidEmail(email) {
  const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  return pattern.test(email);
}
