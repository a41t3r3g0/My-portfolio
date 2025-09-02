// Typewriter

const subtext = "Скоро здесь будет много интересного...";
let subIndex = 0;
let subTyped = false;

function typeSubtext() {
  if (subIndex < subtext.length) {
    document.getElementById("projects_subtext").innerHTML +=
      subtext.charAt(subIndex);
    subIndex++;
    setTimeout(typeSubtext, 60);
  }
}

const observer2 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !subTyped) {
        subTyped = true;
        typeSubtext();
      }
    });
  },
  { threshold: 0.5 }
);

const subEl = document.getElementById("projects_subtext");
observer2.observe(subEl);

// theme-toggle
/* 
function themeToggle() {
    document.body.classList.toggle('light-theme');
    
    const isLight = document.body.classList.contains('light-theme');


const body = document.body;
const bgColor = getComputedStyle(body).backgroundColor;

document.body.classList.toggle('light-theme')

}

document.getElementById("theme-toggle").addEventListener("click", themeToggle); */

const button = document.getElementById("theme-toggle");
const body = document.body;

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  body.classList.add("light-theme");
}

button.addEventListener("click", () => {
  body.classList.toggle("light-theme");
  const isLight = body.classList.contains("light-theme");
  const links = document.getElementsByTagName("a");

  for (let link of links) {
    link.classList.toggle("light-theme");
  }

  document.getElementById("theme-toggle").innerText = isLight ? "🌙" : "☀️";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});
