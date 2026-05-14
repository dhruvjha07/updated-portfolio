<<<<<<< HEAD
// PORTFOLIO DATA

const portfolioData = {
  name: "Dhruv Jha",
  role: "Frontend Developer",

  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "React"
  ],

  projects: [
    {
      title: "Portfolio Website",
      image: "dhruvprofile.png"
    }
  ]
};

// DARK MODE

const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {

    toggleBtn.innerHTML =
      '<i class="fas fa-sun"></i>';

  } else {

    toggleBtn.innerHTML =
      '<i class="fas fa-moon"></i>';
  }
});

// SCROLL ANIMATION

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

  sections.forEach(sec => {

    const top = window.scrollY;

    const offset = sec.offsetTop - 150;

    const height = sec.offsetHeight;

    if (top >= offset && top < offset + height) {

      sec.style.opacity = "1";

      sec.style.transform = "translateY(0px)";
    }
  });
});

sections.forEach(sec => {

  sec.style.opacity = "0";

  sec.style.transform = "translateY(50px)";

  sec.style.transition = "all 1s ease";
});

setTimeout(() => {

  document.querySelector(".hero").style.opacity = "1";

=======
// PORTFOLIO DATA

const portfolioData = {
  name: "Dhruv Jha",
  role: "Frontend Developer",

  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "React"
  ],

  projects: [
    {
      title: "Portfolio Website",
      image: "dhruvprofile.png"
    }
  ]
};

// DARK MODE

const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {

    toggleBtn.innerHTML =
      '<i class="fas fa-sun"></i>';

  } else {

    toggleBtn.innerHTML =
      '<i class="fas fa-moon"></i>';
  }
});

// SCROLL ANIMATION

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

  sections.forEach(sec => {

    const top = window.scrollY;

    const offset = sec.offsetTop - 150;

    const height = sec.offsetHeight;

    if (top >= offset && top < offset + height) {

      sec.style.opacity = "1";

      sec.style.transform = "translateY(0px)";
    }
  });
});

sections.forEach(sec => {

  sec.style.opacity = "0";

  sec.style.transform = "translateY(50px)";

  sec.style.transition = "all 1s ease";
});

setTimeout(() => {

  document.querySelector(".hero").style.opacity = "1";

>>>>>>> 7fe4a7571647ac906cddd0b084a9d33a2a4452b5
}, 300);