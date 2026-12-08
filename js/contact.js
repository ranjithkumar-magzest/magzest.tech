/* =========================================================
   Magzest — Contact form
   Validates client-side, then sends the enquiry straight to
   Bigin as a Contact (see MagzestForm in main.js).
   ========================================================= */

(function () {
  "use strict";

  const form = document.getElementById("contact-form");
  if (!form) return;

  const firstNameInput = document.getElementById("contact-first-name");
  const lastNameInput = document.getElementById("contact-last-name");
  const emailInput = document.getElementById("contact-email");
  const phoneInput = document.getElementById("contact-phone");
  const messageInput = document.getElementById("contact-message");
  const submitBtn = document.getElementById("contact-submit");
  const submitLabel = document.getElementById("contact-submit-label");
  const successBox = document.getElementById("contact-success");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    [firstNameInput, lastNameInput, emailInput, phoneInput, messageInput].forEach((el) => el && window.MagzestForm.clearError(el));

    // Name, email and mobile are all required.
    if (!firstNameInput.value.trim()) {
      window.MagzestForm.showError(firstNameInput, "Please enter your first name.");
      valid = false;
    }
    if (!lastNameInput.value.trim()) {
      window.MagzestForm.showError(lastNameInput, "Please enter your last name.");
      valid = false;
    }
    const email = emailInput.value.trim();
    if (!email) {
      window.MagzestForm.showError(emailInput, "Please enter your email address.");
      valid = false;
    } else if (!window.MagzestForm.validateEmail(email)) {
      window.MagzestForm.showError(emailInput, "Please enter a valid email address.");
      valid = false;
    }
    const phone = phoneInput.value.trim();
    if (!phone) {
      window.MagzestForm.showError(phoneInput, "Please enter your mobile number.");
      valid = false;
    } else if (!window.MagzestForm.validatePhone(phone)) {
      window.MagzestForm.showError(phoneInput, "Please enter a valid mobile number.");
      valid = false;
    }

    if (!valid) return;

    submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = "Sending…";

    window.MagzestForm.submit(form, "contact")
      .then(() => {
        form.classList.add("hidden");
        if (successBox) successBox.classList.remove("hidden");
      })
      .catch(() => {
        submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = "Couldn't send — try again";
      });
  });
})();
