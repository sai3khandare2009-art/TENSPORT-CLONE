document.addEventListener("DOMContentLoaded", () => {

  // Thumbnail click -> change main image
  const thumbs = document.querySelectorAll(".thumb");
  const mainImg = document.getElementById("mainImg");

  thumbs.forEach(t => {
    t.addEventListener("click", () => {
      thumbs.forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      mainImg.src = t.src;
    });
  });

  // -------- NOTICE BAR---------//

  const sizeModal = document.getElementById("sizeModal");
const sizeClose = document.getElementById("sizeClose");
const sizeOk = document.getElementById("sizeOk");

function openSizeModal() {
  sizeModal.classList.add("show");
  sizeModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // stop background scroll
}

function closeSizeModal() {
  sizeModal.classList.remove("show");
  sizeModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Close with X, OK button, clicking outside, or Esc key
sizeClose.addEventListener("click", closeSizeModal);
sizeOk.addEventListener("click", closeSizeModal);

sizeModal.addEventListener("click", (e) => {
  if (e.target === sizeModal) closeSizeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSizeModal();
});

// Show automatically after the page loads
window.addEventListener("load", () => {
  setTimeout(openSizeModal, 500);
});

  // Size selection
  const sizes = document.querySelectorAll(".size:not(.disabled)");
  const sizeText = document.getElementById("selectedSize");

  sizes.forEach(s => {
    s.addEventListener("click", () => {
      sizes.forEach(x => x.classList.remove("active"));
      s.classList.add("active");
      sizeText.textContent = s.textContent;
    });
  });

  // Quantity
  let qty = 1;
  const qtyEl = document.getElementById("qty");
  const plus = document.getElementById("plus");
  const minus = document.getElementById("minus");

  plus.addEventListener("click", () => {
    qty++;
    qtyEl.textContent = qty;
  });

  minus.addEventListener("click", () => {
    if (qty > 1) {
      qty--;
      qtyEl.textContent = qty;
    }
  });

});

const carousel = document.querySelector(".carousel");
const dotsBox = document.getElementById("dots");
const items = document.querySelectorAll(".club-item");

/* ---------- dots ---------- */

function itemWidth() {
  return items[0].offsetWidth;
}

function buildDots() {
  const maxScroll = carousel.scrollWidth - carousel.clientWidth;
  const totalDots = Math.round(maxScroll / itemWidth()) + 1;

  dotsBox.innerHTML = "";
  for (let i = 0; i < totalDots; i++) {
    const dot = document.createElement("button");
    dot.classList.add("dot");
    dot.setAttribute("aria-label", "Go to slide " + (i + 1));
    dot.addEventListener("click", () => {
      carousel.scrollTo({ left: i * itemWidth(), behavior: "smooth" });
    });
    dotsBox.appendChild(dot);
  }
  updateDots();
}

function updateDots() {
  const index = Math.round(carousel.scrollLeft / itemWidth());
  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

// dots follow the scroll (wheel, swipe, drag or dot click)
carousel.addEventListener("scroll", updateDots);

// --------------------GOOGLE LOGIN POPUP------------------------//

const loginModal = document.getElementById("loginModal");
const loginClose = document.getElementById("loginClose");
const loginForm  = document.getElementById("loginForm");
const mobileInp  = document.getElementById("mobile");
const loginError = document.getElementById("loginError");

function openLogin() {
  loginModal.classList.add("show");
  loginModal.setAttribute("aria-hidden", "false");
}
function closeLogin() {
  loginModal.classList.remove("show");
  loginModal.setAttribute("aria-hidden", "true");
}

loginClose.addEventListener("click", closeLogin);
loginModal.addEventListener("click", (e) => {
  if (e.target === loginModal) closeLogin();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLogin();
});

// allow digits only
mobileInp.addEventListener("input", () => {
  mobileInp.value = mobileInp.value.replace(/\D/g, "");
  loginError.textContent = "";
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const number = mobileInp.value.trim();

  // Indian mobile numbers: 10 digits, start with 6-9
  if (!/^[6-9]\d{9}$/.test(number)) {
    loginError.textContent = "Please enter a valid 10-digit mobile number.";
    return;
  }

  const data = {
    mobile: "+91" + number,
    notify: document.getElementById("notify").checked,
  };
  localStorage.setItem("tsUser", JSON.stringify(data));
  console.log("Logged in:", data);
  closeLogin();
});

// open automatically on page load (like the real site)
window.addEventListener("load", () => {
  if (!sessionStorage.getItem("loginShown")) {
    setTimeout(openLogin, 800);
    sessionStorage.setItem("loginShown", "1");
  }
});

/* ---------- mouse drag to scroll (desktop) ---------- */

let isDown = false;
let moved = false;
let startX = 0;
let startScroll = 0;

carousel.addEventListener("mousedown", (e) => {
  isDown = true;
  moved = false;
  startX = e.pageX;
  startScroll = carousel.scrollLeft;
});

window.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  const diff = e.pageX - startX;
  if (Math.abs(diff) > 5) {
    moved = true;
    carousel.classList.add("dragging");
  }
  carousel.scrollLeft = startScroll - diff;
});

window.addEventListener("mouseup", () => {
  if (!isDown) return;
  isDown = false;
  carousel.classList.remove("dragging");

  // snap to the nearest item after dragging
  if (moved) {
    const index = Math.round(carousel.scrollLeft / itemWidth());
    carousel.scrollTo({ left: index * itemWidth(), behavior: "smooth" });
  }
});

// stop the link from opening if the user was dragging
carousel.addEventListener("click", (e) => {
  if (moved) {
    e.preventDefault();
    moved = false;
  }
}, true);

/* ---------- mouse wheel: vertical wheel scrolls sideways ---------- */

carousel.addEventListener("wheel", (e) => {
  if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
    const atStart = carousel.scrollLeft <= 0 && e.deltaY < 0;
    const atEnd =
      carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 1 &&
      e.deltaY > 0;

    // at the ends, let the page scroll normally
    if (atStart || atEnd) return;

    e.preventDefault();
    carousel.scrollLeft += e.deltaY;
  }
}, { passive: false });

/* ---------- init ---------- */

buildDots();
window.addEventListener("resize", buildDots);