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

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formStatus.textContent = "";
    formStatus.style.color = "";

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

    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;
    formStatus.textContent = "Sending your message...";

    const formData = new FormData(form);
    const body = new URLSearchParams(formData).toString();

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      formStatus.textContent = "Thank you! Your message has been sent.";
      form.reset();
    } catch (error) {
      formStatus.style.color = "var(--error)";
      formStatus.textContent =
        "Could not send automatically right now. Please try again or email me directly.";
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}