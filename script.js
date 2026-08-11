// ===============================
// ZUVOX STUDIO — MAIN JAVASCRIPT
// ===============================


// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

  menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
      menuBtn.textContent = "✕";
    } else {
      menuBtn.textContent = "☰";
    }

  });


  // Close menu after clicking a link

  document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("active");

      menuBtn.textContent = "☰";

    });

  });

}


// ===============================
// CURRENT YEAR
// ===============================

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements =
  document.querySelectorAll(
    ".service, .project, .process > div, .about-content, .about-logo, .questions, .contact"
  );


const revealObserver = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("show");

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);


revealElements.forEach(element => {

  element.classList.add("reveal");

  revealObserver.observe(element);

});


// ===============================
// ACTIVE NAVIGATION
// ===============================

const sections =
  document.querySelectorAll("section[id]");

const navItems =
  document.querySelectorAll(".nav-links a");


window.addEventListener("scroll", () => {

  let currentSection = "";

  sections.forEach(section => {

    const sectionTop =
      section.offsetTop - 150;

    const sectionHeight =
      section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {

      currentSection = section.getAttribute("id");

    }

  });


  navItems.forEach(link => {

    link.classList.remove("active-link");

    const href =
      link.getAttribute("href");

    if (href === "#" + currentSection) {

      link.classList.add("active-link");

    }

  });

});


// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", function(event) {

    const targetId =
      this.getAttribute("href");

    if (targetId === "#") return;

    const target =
      document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});


// ===============================
// BUTTON RIPPLE EFFECT
// ===============================

document.querySelectorAll(".btn").forEach(button => {

  button.addEventListener("click", function(event) {

    const ripple =
      document.createElement("span");

    ripple.classList.add("ripple");

    const rect =
      button.getBoundingClientRect();

    ripple.style.left =
      event.clientX - rect.left + "px";

    ripple.style.top =
      event.clientY - rect.top + "px";

    button.appendChild(ripple);

    setTimeout(() => {

      ripple.remove();

    }, 600);

  });

});


// ===============================
// CURSOR GLOW — DESKTOP
// ===============================

const cursorGlow =
  document.createElement("div");

cursorGlow.className =
  "cursor-glow";

document.body.appendChild(cursorGlow);


if (
  window.matchMedia("(pointer:fine)").matches
) {

  document.addEventListener(
    "mousemove",
    event => {

      cursorGlow.style.left =
        event.clientX + "px";

      cursorGlow.style.top =
        event.clientY + "px";

    }
  );

} else {

  cursorGlow.style.display = "none";

}


// ===============================
// FAQ
// ===============================

const faqItems =
  document.querySelectorAll(
    ".questions details"
  );


faqItems.forEach(item => {

  item.addEventListener("toggle", () => {

    if (item.open) {

      faqItems.forEach(other => {

        if (other !== item) {

          other.removeAttribute("open");

        }

      });

    }

  });

});


// ===============================
// PAGE LOAD
// ===============================

window.addEventListener("load", () => {

  document.body.classList.add("loaded");

});
