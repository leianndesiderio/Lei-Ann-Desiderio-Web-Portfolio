const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

// Mobile menu
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", () => {
  menu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", false);
});

// Fill the skill bars when they appear on screen
// watch the track, since an empty bar has no width to detect
document.querySelectorAll(".bar").forEach((bar) => {
  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) {
      const fill = bar.firstElementChild;
      fill.style.width = fill.dataset.level * 10 + "%";
      o.disconnect();
    }
  }).observe(bar);
});

// Copy email button
document.getElementById("copyBtn").addEventListener("click", async () => {
  const status = document.getElementById("status");
  try {
    await navigator.clipboard.writeText("leianndesiderio@gmail.com");
    status.textContent = "Email copied.";
  } catch {
    status.textContent = "Couldn’t copy. Please select the email above.";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();