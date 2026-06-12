const container = document.querySelector(".spotlight-container");
const text = document.querySelector(".spotlight-text");

container.addEventListener("mousemove", (e) => {
  // Get boundaries of the text element to calculate coordinates accurately
  const rect = text.getBoundingClientRect();

  /* Calculate mouse coordinates relative to the top-left of the text */
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // Update the CSS variables in real-time
  text.style.setProperty("--mouse-x", `${x}px`);
  text.style.setProperty("--mouse-y", `${y}px`);
});

/* Optional: Hide the spotlight when the mouse leaves the container */
container.addEventListener("mouseleave", () => {
  text.style.setProperty("--mouse-x", "-500px");
  text.style.setProperty("--mouse-y", "-500px");
});
