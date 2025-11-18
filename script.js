document.addEventListener("DOMContentLoaded", function () {
  const select = document.getElementById("contact-method");
  const magicSection = document.getElementById("magic-comments");

  select.addEventListener("change", function () {
    if (this.value === "Magic") {
      magicSection.style.display = "block";
    } else {
      magicSection.style.display = "none";
    }
  });
});
