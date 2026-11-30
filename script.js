const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  status.textContent = "Cảm ơn bạn. Thông tin đã được ghi nhận trong minh họa.";
  form.reset();
});
