/* Travel NZ - basic script
   1. Menu
   2. Hero slideshow
   3. Testimonial slider
   4. Tour filter and sort
   5. Photo lightbox
   6. Enquiry form
   7. FAQ accordion
*/

document.addEventListener("DOMContentLoaded", function () {
  initMenu();
  initHeroSlideshow();
  initTestimonials();
  initTourFilter();
  initLightbox();
  initForm();
  initFaq();
});

/* 1. Menu - open and close the menu panel */
function initMenu() {
  let toggle = document.querySelector(".nav-toggle");
  let nav = document.getElementById("main-nav");
  if (!toggle || !nav) return;

  let closeBtn = nav.querySelector(".main-nav__close");

  function openMenu() {
    nav.classList.add("is-open");
    document.body.classList.add("nav-open");
    toggle.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", function () {
    if (nav.classList.contains("is-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeMenu);
  }

  // Escape key closes the menu
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });
}

/* 2. Hero slideshow - previous / next buttons and auto-play */
function initHeroSlideshow() {
  let slider = document.querySelector('[data-slider="hero"]');
  if (!slider) return;

  let track = slider.querySelector(".hero-slider__track");
  let slides = slider.querySelectorAll(".hero-slide");
  let prevBtn = slider.querySelector("[data-slider-prev]");
  let nextBtn = slider.querySelector("[data-slider-next]");
  let current = 0;

  function goTo(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    current = index;

    track.style.transform = "translateX(-" + current * 100 + "%)";

    // Buttons turn white on the first and last slide
    prevBtn.classList.toggle("is-disabled", current === 0);
    nextBtn.classList.toggle("is-disabled", current === slides.length - 1);
  }

  prevBtn.addEventListener("click", function () {
    goTo(current - 1);
  });

  nextBtn.addEventListener("click", function () {
    goTo(current + 1);
  });

  // Change slide every 6 seconds
  setInterval(function () {
    goTo(current + 1);
  }, 6000);

  goTo(0);
}

/* 3. Testimonials - show one at a time */
function initTestimonials() {
  let wrapper = document.querySelector('[data-slider="testimonials"]');
  if (!wrapper) return;

  let items = wrapper.querySelectorAll(".testimonial");
  let prevBtn = wrapper.querySelector("[data-slider-prev]");
  let nextBtn = wrapper.querySelector("[data-slider-next]");
  let current = 0;

  function show(index) {
    if (index < 0) index = items.length - 1;
    if (index >= items.length) index = 0;
    current = index;

    for (let i = 0; i < items.length; i++) {
      items[i].classList.remove("is-active");
    }
    items[current].classList.add("is-active");
  }

  prevBtn.addEventListener("click", function () {
    show(current - 1);
  });

  nextBtn.addEventListener("click", function () {
    show(current + 1);
  });
}

/* 4. Tour filter and sort */
function initTourFilter() {
  let form = document.getElementById("tour-filter");
  let grid = document.getElementById("tour-grid");
  if (!form || !grid) return;

  let cards = Array.prototype.slice.call(grid.querySelectorAll(".tour-card"));
  let status = document.getElementById("filter-status");
  let noResults = document.getElementById("no-results");

  // data-days can be "7" or "5-14"
  function minDays(card) {
    return parseInt(card.dataset.days, 10);
  }

  function maxDays(card) {
    let parts = card.dataset.days.split("-");
    return parseInt(parts[parts.length - 1], 10);
  }

  function matchesDuration(card, value) {
    if (value === "short") return minDays(card) <= 5;
    if (value === "medium") return maxDays(card) >= 6 && minDays(card) <= 9;
    if (value === "long") return maxDays(card) >= 10;
    return true; // "all"
  }

  function updateTours() {
    let region = form.region.value;
    let duration = form.duration.value;
    let style = form.style.value;
    let sort = form.sort.value;
    let visible = 0;

    // Show or hide each card
    cards.forEach(function (card) {
      let styles = card.dataset.styles.split(" ");
      let show = true;

      if (region !== "all" && card.dataset.region !== region) show = false;
      if (!matchesDuration(card, duration)) show = false;
      if (style !== "all" && styles.indexOf(style) === -1) show = false;

      card.hidden = !show;
      if (show) visible++;
    });

    // Sort the cards
    cards.sort(function (a, b) {
      if (sort === "price-low") return a.dataset.price - b.dataset.price;
      if (sort === "price-high") return b.dataset.price - a.dataset.price;
      if (sort === "duration") return minDays(a) - minDays(b);
      return a.dataset.order - b.dataset.order;
    });

    cards.forEach(function (card) {
      grid.appendChild(card);
    });

    status.textContent = "Showing " + visible + " of " + cards.length + " tours";
    noResults.hidden = visible !== 0;
  }

  form.addEventListener("change", updateTours);
  form.addEventListener("submit", function (event) {
    event.preventDefault();
  });
}

/* 5. Photo lightbox */
function initLightbox() {
  let lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  let triggers = document.querySelectorAll("[data-lightbox]");
  let image = lightbox.querySelector(".lightbox__image");
  let caption = lightbox.querySelector(".lightbox__caption");
  let counter = lightbox.querySelector(".lightbox__counter");
  let closeBtn = lightbox.querySelector(".lightbox__close");
  let prevBtn = lightbox.querySelector(".lightbox__nav--prev");
  let nextBtn = lightbox.querySelector(".lightbox__nav--next");
  let current = 0;

  // Only the photos of tours that are not hidden by the filter
  function getVisible() {
    let all = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
    return all.filter(function (trigger) {
      return !trigger.closest(".tour-card").hidden;
    });
  }

  function show(index) {
    let list = getVisible();
    if (list.length === 0) return;
    if (index < 0) index = list.length - 1;
    if (index >= list.length) index = 0;
    current = index;

    let img = list[current].querySelector("img");
    let title = list[current].closest(".tour-card").querySelector(".tour-card__label").textContent;

    image.src = img.src;
    image.alt = img.alt;
    caption.textContent = title;
    counter.textContent = current + 1 + " / " + list.length;
  }

  function open(trigger) {
    show(getVisible().indexOf(trigger));
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("nav-open"); // stops the page scrolling
  }

  function close() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("nav-open");
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      open(trigger);
    });
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", function () {
    show(current - 1);
  });
  nextBtn.addEventListener("click", function () {
    show(current + 1);
  });

  // Click the dark background to close
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) close();
  });

  // Keyboard: Escape closes, arrows change photo
  document.addEventListener("keydown", function (event) {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
}

/* 6. Enquiry form - show a message under each field that is wrong */
function initForm() {
  let form = document.getElementById("enquiry-form");
  if (!form) return;

  let success = document.getElementById("form-success");
  form.setAttribute("novalidate", ""); // use our messages, not browser pop-ups

  // Dates cannot be in the past
  let dates = document.getElementById("dates");
  if (dates) dates.min = new Date().toISOString().split("T")[0];

  // Returns true if the field is OK
  function checkField(field) {
    let error = document.getElementById(field.id + "-error");
    let text = "";

    if (field.validity.valueMissing) {
      text = "Please fill in this field.";
    } else if (field.validity.typeMismatch) {
      text = "Please enter a valid value, e.g. name@example.com.";
    } else if (field.validity.tooShort) {
      text = "This is too short.";
    } else if (field.validity.rangeUnderflow) {
      text = "Please choose a date in the future.";
    }

    if (error) error.textContent = text;
    field.classList.toggle("is-invalid", text !== "");
    return text === "";
  }

  let fields = form.querySelectorAll("input, select, textarea");

  fields.forEach(function (field) {
    field.addEventListener("blur", function () {
      checkField(field);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let allGood = true;

    fields.forEach(function (field) {
      if (!checkField(field)) allGood = false;
    });

    if (allGood) {
      success.hidden = false;
      form.reset();
    } else {
      success.hidden = true;
    }
  });
}

/* 7. FAQ accordion - one answer open at a time */
function initFaq() {
  let accordion = document.querySelector("[data-accordion]");
  if (!accordion) return;

  let buttons = accordion.querySelectorAll(".faq__question");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      let wasOpen = button.getAttribute("aria-expanded") === "true";

      // Close all answers
      buttons.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        document.getElementById(other.getAttribute("aria-controls")).hidden = true;
      });

      // Open the one that was clicked (unless it was already open)
      if (!wasOpen) {
        button.setAttribute("aria-expanded", "true");
        document.getElementById(button.getAttribute("aria-controls")).hidden = false;
      }
    });
  });
}