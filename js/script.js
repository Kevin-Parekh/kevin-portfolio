(function () {
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var header = document.querySelector(".site-header");
  var logo = document.querySelector(".site-header .logo");
  var navLinks = document.querySelectorAll(".site-nav a");
  var path = (window.location.pathname || "").split("?")[0];
  var isAboutPage = /(^|\/)about\.html$/.test(path);
  var isProjectsPage = /(^|\/)projects\.html$/.test(path);
  var isContactPage = /(^|\/)contact\.html$/.test(path);

  function isHomeHref(href) {
    if (!href) return false;
    var base = href.split("#")[0];
    return (
      href === "index.html" ||
      href === "./index.html" ||
      /(^|\/)index\.html$/.test(base)
    );
  }

  function isProjectsHref(href) {
    if (!href) return false;
    var base = href.split("#")[0] || "";
    return (
      href === "#projects" ||
      /#projects$/.test(href) ||
      base === "projects.html" ||
      /(^|\/)projects\.html$/.test(base)
    );
  }

  function isContactHref(href) {
    if (!href) return false;
    var base = href.split("#")[0] || "";
    return (
      href === "#contact" ||
      /#contact$/.test(href) ||
      base === "contact.html" ||
      /(^|\/)contact\.html$/.test(base)
    );
  }

  function isAboutHref(href) {
    if (!href) return false;
    var base = href.split("#")[0];
    return base === "about.html" || /(^|\/)about\.html$/.test(base);
  }

  function setAboutPageNavActive() {
    navLinks.forEach(function (link) {
      var href = link.getAttribute("href") || "";
      var isAbout = isAboutHref(href);
      link.classList.toggle("is-active", isAbout);
      if (isAbout) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    if (logo) {
      logo.classList.remove("is-active");
      logo.removeAttribute("aria-current");
    }
  }

  function setProjectsPageNavActive() {
    navLinks.forEach(function (link) {
      var href = link.getAttribute("href") || "";
      var base = href.split("#")[0] || "";
      var isProjects =
        base === "projects.html" || /(^|\/)projects\.html$/.test(base);
      link.classList.toggle("is-active", isProjects);
      if (isProjects) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    if (logo) {
      logo.classList.remove("is-active");
      logo.removeAttribute("aria-current");
    }
  }

  function setContactPageNavActive() {
    navLinks.forEach(function (link) {
      var href = link.getAttribute("href") || "";
      var base = href.split("#")[0] || "";
      var isContact =
        base === "contact.html" || /(^|\/)contact\.html$/.test(base);
      link.classList.toggle("is-active", isContact);
      if (isContact) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    if (logo) {
      logo.classList.remove("is-active");
      logo.removeAttribute("aria-current");
    }
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    var success = document.getElementById("contact-success");
    var errorBox = document.getElementById("contact-error");
    var errorText = document.getElementById("contact-error-text");
    var submitBtn = document.getElementById("submit-btn");
    var btnText = submitBtn ? submitBtn.querySelector(".btn-text") : null;
    var btnSpinner = submitBtn ? submitBtn.querySelector(".btn-spinner") : null;
    if (!form || !success) return;

    function setLoading(loading) {
      if (submitBtn) submitBtn.disabled = loading;
      if (btnText) btnText.hidden = loading;
      if (btnSpinner) btnSpinner.hidden = !loading;
    }

    function showError(msg) {
      if (errorBox && errorText) {
        errorText.textContent = msg || "Something went wrong. Please try again.";
        errorBox.hidden = false;
        errorBox.focus();
      }
    }

    function hideError() {
      if (errorBox) errorBox.hidden = true;
    }

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      hideError();
      setLoading(true);

      var formData = {
        full_name: form.full_name.value.trim(),
        email: form.email.value.trim(),
        subject: form.subject.value,
        message: form.message.value.trim(),
      };

      try {
        if (typeof supabaseClient === "undefined") {
          throw new Error("Supabase client is not loaded. Please refresh and try again.");
        }

        var { error } = await supabaseClient
          .from("contact_submissions")
          .insert([formData]);

        if (error) throw error;

        // Success
        form.reset();
        form.hidden = true;
        success.hidden = false;
        success.focus();
      } catch (err) {
        var message =
          err && err.message
            ? err.message
            : "Something went wrong. Please try again.";
        showError(message);
      } finally {
        setLoading(false);
      }
    });
  }

  if (isAboutPage) {
    setAboutPageNavActive();
    return;
  }

  if (isProjectsPage) {
    setProjectsPageNavActive();
    return;
  }

  if (isContactPage) {
    setContactPageNavActive();
    initContactForm();
    return;
  }

  var sections = document.querySelectorAll("#home, #projects, #contact");

  function sectionDocumentTop(el) {
    return window.scrollY + el.getBoundingClientRect().top;
  }

  function updateActiveNav() {
    if (!sections.length) return;

    var headerH = header ? header.offsetHeight : 0;
    var trigger = window.scrollY + headerH + 12;
    var activeId = "home";

    for (var i = sections.length - 1; i >= 0; i--) {
      if (sectionDocumentTop(sections[i]) <= trigger) {
        activeId = sections[i].id;
        break;
      }
    }

    navLinks.forEach(function (link) {
      var href = link.getAttribute("href") || "";
      var isActive = false;
      if (activeId === "home") {
        isActive = isHomeHref(href);
      } else if (activeId === "projects") {
        isActive = isProjectsHref(href);
      } else if (activeId === "contact") {
        isActive = isContactHref(href);
      }
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (logo) {
      var href = logo.getAttribute("href") || "";
      var logoActive = activeId === "home" && isHomeHref(href);
      logo.classList.toggle("is-active", logoActive);
    }
  }

  function onScroll() {
    window.requestAnimationFrame(updateActiveNav);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateActiveNav, { passive: true });
  window.addEventListener("load", updateActiveNav);
  updateActiveNav();
})();
