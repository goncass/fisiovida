// Menu mobile
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".menu-toggle");
  var navLinks = document.querySelector(".nav-links");

  if (toggle && navLinks) {
    toggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });
  }

  // Formulário de contacto (Web3Forms)
  var form = document.getElementById("contact-form");
  if (form) {
    var success = form.querySelector(".form-success");
    var error = form.querySelector(".form-error");
    var submitBtn = form.querySelector("button[type=submit]");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (success) success.classList.remove("visible");
      if (error) error.classList.remove("visible");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "A enviar...";
      }

      var formData = new FormData(form);

      fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      })
        .then(function (response) {
          return response.json();
        })
        .then(function (data) {
          if (data.success) {
            if (success) success.classList.add("visible");
            form.reset();
          } else {
            if (error) error.classList.add("visible");
          }
        })
        .catch(function () {
          if (error) error.classList.add("visible");
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Marcar avaliação";
          }
        });
    });
  }
});
