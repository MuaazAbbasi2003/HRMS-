const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    // Remove active classes
    slides.forEach((slide) => slide.classList.remove("active"));
    dots.forEach((d) => d.classList.remove("active"));

    // Add active to clicked
    slides[index].classList.add("active");
    dots[index].classList.add("active");
  });
});
