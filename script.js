document.getElementById("registrationForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let isValid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const message = document.getElementById("message");

  const errorElements = document.querySelectorAll(".error");
  errorElements.forEach(e => e.textContent = ""); // Clear previous errors

  if (name.value.trim() === "") {
    setError(name, "Name is required");
    isValid = false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email.value.trim() === "") {
    setError(email, "Email is required");
    isValid = false;
  } else if (!emailPattern.test(email.value)) {
    setError(email, "Invalid email format");
    isValid = false;
  }

  if (password.value.trim() === "") {
    setError(password, "Password is required");
    isValid = false;
  } else if (password.value.length < 6) {
    setError(password, "Password must be at least 6 characters");
    isValid = false;
  }

  if (confirmPassword.value.trim() === "") {
    setError(confirmPassword, "Please confirm your password");
    isValid = false;
  } else if (password.value !== confirmPassword.value) {
    setError(confirmPassword, "Passwords do not match");
    isValid = false;
  }

  if (message.value.trim() === "") {
    setError(message, "Message cannot be empty");
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted successfully ✅");
    this.reset();
  }
});

function setError(input, message) {
  const formGroup = input.parentElement;
  const error = formGroup.querySelector(".error");
  error.textContent = message;
}