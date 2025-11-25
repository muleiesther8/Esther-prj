document.addEventListener("DOMContentLoaded", () => {
  const poems = document.querySelector("#poems");
  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = "Toggle Poems";
  poems.prepend(toggleBtn);

  toggleBtn.addEventListener("click", () => {
    poems.classList.toggle("hidden");
  });
});