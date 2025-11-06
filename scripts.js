/* Add your JavaScript to this file */

window.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".newsletter form");
  const emailInput = document.querySelector(".newsletter input[type='email']");
  const messageBox = document.querySelector(".newsletter .message");

  if (!form || !emailInput || !messageBox) return;

  function isValidEmail(value) {
    // Simple validity using HTML5 or a light pattern
    if (emailInput.checkValidity) return emailInput.checkValidity();
    // Fallback regex (very permissive)
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const value = emailInput.value.trim();
    if (value && isValidEmail(value)) {
      messageBox.textContent = `Thank you! Your email address ${value} has been added to our mailing list!`;
      messageBox.classList.remove("error");
      messageBox.classList.add("success");
      // Optional: clear the field
      // emailInput.value = "";
    } else {
      messageBox.textContent = "Please enter a valid email address.";
      messageBox.classList.remove("success");
      messageBox.classList.add("error");
      emailInput.focus();
    }
  });
});
