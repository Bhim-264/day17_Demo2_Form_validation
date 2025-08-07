// script.js

document.getElementById("userForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Stop form from submitting

  // Get values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  // Error elements
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");

  // Clear old errors
  nameError.textContent = "";
  emailError.textContent = "";
  phoneError.textContent = "";

  let isValid = true;

  // Validate name
  if (name === "") {
    nameError.textContent = "Name is required.";
    isValid = false;
  }

  // Validate email
  const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!emailPattern.test(email)) {
    emailError.textContent = "Invalid email format.";
    isValid = false;
  }

  // Validate phone (exactly 10 digits)
  const phonePattern = /^[0-9]{10}$/;
  if (!phonePattern.test(phone)) {
    phoneError.textContent = "Phone must be 10 digits.";
    isValid = false;
  }

  // If valid, add to list
  if (isValid) {
    const userList = document.getElementById("userList");
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = `👤 ${name} | 📧 ${email} | 📱 ${phone}`;
    userList.appendChild(li);

    // Reset form
    document.getElementById("userForm").reset();
  }
});
