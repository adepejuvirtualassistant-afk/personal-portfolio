const form = document.getElementById("contactForm");

if (form) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formStatus = document.getElementById("formStatus");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formStatus.textContent = "";

    let isValid = true;

    if (nameInput.value.trim().length < 2) {
      nameError.textContent = "Please enter at least 2 characters for your name.";
      isValid = false;
    }

    if (!emailPattern.test(emailInput.value.trim())) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    if (messageInput.value.trim().length < 10) {
      messageError.textContent = "Please enter a message of at least 10 characters.";
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    formStatus.textContent = "Message validated locally. Connect a form backend to send live emails.";
    form.reset();
  });
}