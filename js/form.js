import {
  validateEmail,
  validatePhone,
  allowedFileType,
  formatBytes
} from "./utils.js";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("applicationForm");
  if (!form) return;

  const resumeInput = document.getElementById("resume");
  const fileInfo = document.getElementById("fileInfo");

  // ------- Resume file preview -------
  resumeInput.addEventListener("change", () => {
    const file = resumeInput.files[0];

    if (!file) {
      fileInfo.textContent = "No file selected";
      return;
    }

    if (!allowedFileType(file.name)) {
      fileInfo.textContent = "Invalid file type (only PDF, DOC, DOCX allowed)";
      resumeInput.value = "";
      return;
    }

    fileInfo.textContent = `Selected: ${file.name} (${formatBytes(file.size)})`;
  });

  // ------- Form Submit -------
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const exp = form.experience.value;

    // Validate
    if (name.length < 2) return alert("Enter a valid name");
    if (!validateEmail(email)) return alert("Enter a valid email");
    if (!validatePhone(phone)) return alert("Enter a valid phone");
    if (!resumeInput.files.length) return alert("Please upload your resume");

    // store user info in sessionStorage
    const userData = { name, email, phone, exp };
    sessionStorage.setItem("userData", JSON.stringify(userData));

    // redirect
    window.location.href = "./thankyou.html";
  });
});
