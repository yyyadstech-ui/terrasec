/* TerraSec Consultancy — site behaviour
   No analytics, no advertising pixels, no third-party scripts. */

(function () {
  "use strict";

  var doc = document;
  var header = doc.querySelector("[data-header]");
  var menu = doc.querySelector("[data-mobile-menu]");
  var toggle = doc.querySelector("[data-menu-toggle]");
  var body = doc.body;
  var main = doc.querySelector("main");
  var footer = doc.querySelector(".site-footer");

  /* Header state ---------------------------------------------------------- */
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 24) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* Mobile menu ----------------------------------------------------------- */
  function setMenu(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.querySelector(".menu-toggle__label").textContent = open ? "Close" : "Menu";
    body.classList.toggle("menu-open", open);
    header.classList.toggle("is-open", open);
    if (main) {
      if (open) main.setAttribute("inert", "");
      else main.removeAttribute("inert");
    }
    if (footer) {
      if (open) footer.setAttribute("inert", "");
      else footer.removeAttribute("inert");
    }
    if (open) {
      menu.removeAttribute("inert");
      var first = menu.querySelector("a");
      if (first) window.setTimeout(function () { first.focus(); }, 120);
    } else {
      menu.setAttribute("inert", "");
    }
  }

  if (menu) {
    menu.setAttribute("inert", "");
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980 && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
      }
    });
  }

  /* Reveal on scroll ------------------------------------------------------ */
  var revealItems = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  /* Legal table of contents ---------------------------------------------- */
  var tocLinks = Array.prototype.slice.call(doc.querySelectorAll(".legal-toc a[href^='#']"));

  if (tocLinks.length && "IntersectionObserver" in window) {
    var sections = tocLinks.map(function (link) {
      return doc.querySelector(link.getAttribute("href"));
    }).filter(Boolean);

    var tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });

    sections.forEach(function (section) { tocObserver.observe(section); });
  }

  /* Contact form ---------------------------------------------------------
     The site is static. Submitting composes an email in the visitor's mail
     application; nothing is transmitted to or stored by this website. */
  var form = doc.querySelector("[data-contact-form]");
  var status = doc.querySelector("[data-form-status]");

  if (form) {
    form.addEventListener("submit", function (event) {
      if (!form.checkValidity()) {
        return;
      }

      event.preventDefault();

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var company = String(data.get("company") || "").trim();
      var stage = String(data.get("stage") || "").trim();
      var budget = String(data.get("budget") || "").trim();
      var message = String(data.get("message") || "").trim();

      var subject = "Website enquiry — " + (company || name || "New project");

      var lines = [
        "Name: " + name,
        "Email: " + email,
        "Company / studio: " + (company || "Not provided"),
        "Project stage: " + (stage || "Not provided"),
        "Budget range: " + (budget || "Not provided"),
        "",
        "About the project:",
        message,
        "",
        "— Sent from terrasecconsultancy.com"
      ];

      var mailto = "mailto:jason@terrasecconsultancy.com"
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(lines.join("\n"));

      window.location.href = mailto;

      if (status) {
        status.textContent = "Your email app should open with the enquiry ready to send. If it does not, please email jason@terrasecconsultancy.com directly.";
        status.classList.add("is-visible");
      }
    });
  }
})();
