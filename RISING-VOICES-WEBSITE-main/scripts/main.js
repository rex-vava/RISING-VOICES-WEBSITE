(function () {
  var data = window.RVData.getSiteData();
  var animatedStats = false;

  function formatDate(dateString) {
    var date = new Date(dateString);
    if (Number.isNaN(date.getTime())) {
      return dateString;
    }
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }

  async function loadSiteData() {
    if (!window.RVApi || !window.RVApi.getContent) {
      return;
    }
    try {
      var remoteContent = await window.RVApi.getContent();
      if (remoteContent && typeof remoteContent === "object") {
        data = remoteContent;
      }
    } catch (error) {
      console.warn("Using local fallback content.", error.message);
    }
  }

  function showFormStatus(form, message, isError) {
    var status = form.querySelector(".status");
    if (!status) {
      return;
    }
    if (message) {
      status.textContent = message;
    }
    status.style.color = isError ? "#b91c1c" : "";
    status.classList.add("visible");
    window.setTimeout(function () {
      status.classList.remove("visible");
      status.style.color = "";
    }, 3500);
  }

  function preserveReadonlyValues(form) {
    var values = [];
    form.querySelectorAll("[readonly]").forEach(function (field) {
      values.push({ element: field, value: field.value });
    });
    return values;
  }

  function restoreReadonlyValues(snapshot) {
    snapshot.forEach(function (entry) {
      entry.element.value = entry.value;
    });
  }

  function wireForms() {
    var forms = document.querySelectorAll("form[data-form-name]");
    forms.forEach(function (form) {
      form.addEventListener("submit", async function (event) {
        event.preventDefault();

        var formData = new FormData(form);
        var fields = {};
        formData.forEach(function (value, key) {
          fields[key] = value;
        });

        try {
          if (!window.RVApi || !window.RVApi.submitForm) {
            throw new Error("Backend API unavailable.");
          }
          await window.RVApi.submitForm(
            form.getAttribute("data-form-name"),
            fields,
            window.location.pathname
          );
          var snapshot = preserveReadonlyValues(form);
          form.reset();
          restoreReadonlyValues(snapshot);
          showFormStatus(form, null, false);
        } catch (error) {
          showFormStatus(form, "Submission failed. Please try again.", true);
        }
      });
    });
  }

  function renderObjectives() {
    var list = document.getElementById("objectives-list");
    if (!list) return;
    list.innerHTML = (data.objectives || [])
      .map(function (obj) {
        return "<li>" + obj + "</li>";
      })
      .join("");
  }

  function renderLeadership() {
    var grid = document.getElementById("leadership-grid");
    if (!grid) return;
    grid.innerHTML = (data.leadership || [])
      .map(function (member) {
        var initials = (member.name || "?").split(" ").map(function (s) { return s.charAt(0); }).join("").slice(0, 2);
        return (
          '<article class="leader-card">' +
          '<div class="leader-avatar" data-initials="' + initials + '">' + initials + "</div>" +
          "<h4>" + member.name + "</h4>" +
          "<div class='leader-title'>" + member.title + "</div>" +
          "<p>" + member.bio + "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderStats() {
    var grid = document.getElementById("stats-grid");
    if (!grid) {
      return;
    }

    grid.innerHTML = (data.impactStats || [])
      .map(function (stat) {
        return (
          '<article class="card stat-card">' +
          '<div class="stat-value" data-target="' +
          stat.value +
          '" data-suffix="' +
          stat.suffix +
          '">0</div>' +
          '<div class="stat-label">' +
          stat.label +
          "</div>" +
          '<div class="stat-desc">' +
          stat.description +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function animateStats() {
    if (animatedStats) {
      return;
    }

    var nodes = document.querySelectorAll(".stat-value");
    if (!nodes.length) {
      return;
    }
    animatedStats = true;

    nodes.forEach(function (node) {
      var target = Number(node.getAttribute("data-target")) || 0;
      var suffix = node.getAttribute("data-suffix") || "";
      var current = 0;
      var duration = 1200;
      var step = Math.max(1, Math.round(target / (duration / 16)));
      var timer = window.setInterval(function () {
        current += step;
        if (current >= target) {
          current = target;
          window.clearInterval(timer);
        }
        node.textContent = current + suffix;
      }, 16);
    });
  }

  function observeStatSection() {
    var section = document.getElementById("impact");
    if (!section || !("IntersectionObserver" in window)) {
      animateStats();
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateStats();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(section);
  }

  function buildProgramCard(program) {
    var outcomes = (program.outcomes || [])
      .map(function (item) {
        return '<span class="pill">' + item + "</span>";
      })
      .join("");

    return (
      '<article class="card program-card">' +
      '<img src="' +
      program.image +
      '" alt="' +
      program.title +
      '">' +
      '<div class="program-content">' +
      "<h3>" +
      program.title +
      "</h3>" +
      "<p>" +
      program.summary +
      "</p>" +
      '<div class="pill-row">' +
      outcomes +
      "</div>" +
      '<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">' +
      '<a class="btn btn-secondary" href="programs/' +
      program.slug +
      '.html">View Program</a>' +
      '<a class="btn btn-outline" href="#events">Register Interest</a>' +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderPrograms(query) {
    var grid = document.getElementById("program-grid");
    if (!grid) {
      return;
    }

    var normalized = (query || "").trim().toLowerCase();
    var filtered = (data.programs || []).filter(function (program) {
      if (!normalized) {
        return true;
      }
      var blob =
        program.title +
        " " +
        program.summary +
        " " +
        (program.outcomes || []).join(" ");
      return blob.toLowerCase().indexOf(normalized) !== -1;
    });

    if (!filtered.length) {
      grid.innerHTML =
        '<article class="card program-content">No matching programs found.</article>';
      return;
    }

    grid.innerHTML = filtered.map(buildProgramCard).join("");
  }

  function renderTestimonials() {
    var list = document.getElementById("testimonial-list");
    if (!list) {
      return;
    }
    list.innerHTML = (data.testimonials || [])
      .map(function (testimonial) {
        return (
          "<li>" +
          '"' +
          testimonial.quote +
          '"' +
          "<br><strong>" +
          testimonial.author +
          "</strong></li>"
        );
      })
      .join("");
  }

  function renderPartners() {
    var grid = document.getElementById("partner-grid");
    if (!grid) return;

    grid.innerHTML = (data.partners || [])
      .map(function (countryGroup) {
        var orgs = (countryGroup.organizations || [])
          .map(function (org) {
            var initials = org.name.split(" ").map(function (s) { return s.charAt(0); }).join("").slice(0, 2);
            var color = org.logoColor || "#1e3a5f";
            var website = org.website
              ? '<br><a target="_blank" rel="noreferrer" href="' +
                org.website +
                '">Visit partner</a>'
              : "";
            return (
              "<li>" +
              '<span class="partner-logo" style="background:' + color + '">' + initials + "</span>" +
              "<div>" +
              "<strong>" + org.name + "</strong><br><span>" + org.description + "</span>" +
              website +
              "</div>" +
              "</li>"
            );
          })
          .join("");

        return (
          '<article class="card partner-card">' +
          "<h3>" +
          countryGroup.country +
          " (" + countryGroup.organizations.length + ")" +
          "</h3>" +
          '<ul class="team-list">' +
          orgs +
          "</ul>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderGallery(selectedCategory) {
    var controls = document.getElementById("gallery-controls");
    var grid = document.getElementById("gallery-grid");
    if (!controls || !grid) {
      return;
    }

    var categories = ["All"].concat(
      Array.from(
        new Set(
          (data.galleryItems || []).map(function (item) {
            return item.category;
          })
        )
      )
    );

    controls.innerHTML = categories
      .map(function (category) {
        var activeClass =
          category === selectedCategory || (!selectedCategory && category === "All")
            ? "active"
            : "";
        return (
          '<button class="' +
          activeClass +
          '" data-gallery-category="' +
          category +
          '">' +
          category +
          "</button>"
        );
      })
      .join("");

    var filtered = (data.galleryItems || []).filter(function (item) {
      if (!selectedCategory || selectedCategory === "All") {
        return true;
      }
      return item.category === selectedCategory;
    });

    grid.innerHTML = filtered
      .map(function (item) {
        var media = "";
        if (item.type === "instagram" && item.permalink) {
          media =
            '<blockquote class="instagram-media" data-instgrm-permalink="' +
            item.permalink +
            '" data-instgrm-version="14" style="background:#fff;border:0;margin:0;max-width:100%;min-width:100%;width:100%;">' +
            '<a href="' +
            item.permalink +
            '" target="_blank" rel="noreferrer">View on Instagram</a></blockquote>';
        } else if (item.type === "video") {
          media =
            '<iframe src="' +
            item.src +
            '" title="' +
            item.title +
            '" loading="lazy" allowfullscreen></iframe>';
        } else {
          media = '<img src="' + item.src + '" alt="' + item.title + '">';
        }

        return (
          '<article class="gallery-item">' +
          media +
          '<div class="gallery-caption"><strong>' +
          item.category +
          ":</strong> " +
          item.title +
          (item.permalink
            ? ' <a href="' +
              item.permalink +
              '" target="_blank" rel="noreferrer">Open post</a>'
            : "") +
          "</div></article>"
        );
      })
      .join("");

    if (window.instgrm && window.instgrm.Embeds) {
      window.instgrm.Embeds.process();
    }

    controls.querySelectorAll("button").forEach(function (button) {
      button.addEventListener("click", function () {
        renderGallery(button.getAttribute("data-gallery-category"));
      });
    });
  }

  function renderNews(query) {
    var grid = document.getElementById("news-grid");
    if (!grid) {
      return;
    }

    var normalized = (query || "").trim().toLowerCase();
    var filtered = (data.news || []).filter(function (article) {
      if (!normalized) {
        return true;
      }
      var blob = article.title + " " + article.excerpt;
      return blob.toLowerCase().indexOf(normalized) !== -1;
    });

    if (!filtered.length) {
      grid.innerHTML =
        '<article class="card news-card">No matching stories found.</article>';
      return;
    }

    grid.innerHTML = filtered
      .map(function (article) {
        var url = article.url || "#";
        return (
          '<article class="card news-card">' +
          '<div class="news-meta">' +
          formatDate(article.date) +
          "</div>" +
          "<h3>" +
          article.title +
          "</h3>" +
          "<p>" +
          article.excerpt +
          "</p>" +
          '<a href="' +
          url +
          '" class="btn btn-outline">Read Story</a>' +
          "</article>"
        );
      })
      .join("");
  }

  function renderSocialFeed() {
    var grid = document.getElementById("social-feed-grid");
    if (!grid) return;

    var platformIcons = {
      Instagram: "\u{1F4F7}",
      Facebook: "\u{1F464}",
      X: "\u{1F426}"
    };

    grid.innerHTML = (data.socialFeed || [])
      .map(function (item) {
        var icon = platformIcons[item.platform] || "\u{1F4AC}";
        return (
          '<article class="card social-post-card">' +
          '<div class="social-post-header">' +
          '<span class="social-post-icon">' + icon + "</span>" +
          "<strong>" + item.platform + "</strong>" +
          "</div>" +
          "<p>" + item.title + "</p>" +
          '<a href="' + item.url +
          '" target="_blank" rel="noreferrer" class="btn btn-outline">View on ' +
          item.platform +
          "</a>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderDonate() {
    var grid = document.getElementById("donate-grid");
    if (!grid) return;
    grid.innerHTML = (data.donateOptions || [])
      .map(function (option) {
        var amountDisplay = option.amount === "other" ? "Custom" : "$" + option.amount;
        return (
          '<article class="card donate-card">' +
          '<div class="donate-amount">' + amountDisplay + "</div>" +
          "<h4>" + option.tier + "</h4>" +
          "<p>" + option.label + "</p>" +
          '<span class="pill">' + option.tier + "</span>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderResources() {
    var grid = document.getElementById("resource-grid");
    if (!grid) {
      return;
    }

    grid.innerHTML = (data.resources || [])
      .map(function (item) {
        return (
          '<article class="card news-card">' +
          '<div class="news-meta">' +
          item.type +
          "</div>" +
          "<h3>" +
          item.title +
          "</h3>" +
          '<a href="' +
          item.url +
          '" target="_blank" rel="noreferrer" class="btn btn-secondary">Download</a>' +
          "</article>"
        );
      })
      .join("");
  }

  function openRegistration(eventTitle) {
    var modal = document.getElementById("registration-modal");
    var eventField = document.getElementById("event-name-field");
    if (!modal || !eventField) {
      return;
    }
    eventField.value = eventTitle;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeRegistration() {
    var modal = document.getElementById("registration-modal");
    if (!modal) {
      return;
    }
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  function renderEvents() {
    var grid = document.getElementById("events-grid");
    if (!grid) {
      return;
    }

    grid.innerHTML = (data.events || [])
      .map(function (eventItem, index) {
        var button = eventItem.registrationOpen
          ? '<button class="btn btn-primary event-register" data-event-id="' +
            index +
            '">Register</button>'
          : '<button class="btn btn-outline" disabled>Registration Closed</button>';

        return (
          '<article class="card event-card">' +
          '<div class="event-meta">' +
          formatDate(eventItem.date) +
          " | " +
          eventItem.location +
          "</div>" +
          "<h3>" +
          eventItem.title +
          "</h3>" +
          button +
          "</article>"
        );
      })
      .join("");

    grid.querySelectorAll(".event-register").forEach(function (button) {
      button.addEventListener("click", function () {
        var eventId = Number(button.getAttribute("data-event-id"));
        var eventItem = data.events[eventId];
        if (eventItem) {
          openRegistration(eventItem.title);
        }
      });
    });
  }

  function populateGlobalInfo() {
    var contactText =
      data.contact.email + " | " + data.contact.phone + " | " + data.contact.address;
    var topbarContact = document.getElementById("topbar-contact");
    if (topbarContact) {
      topbarContact.textContent = contactText;
    }

    var contactEmail = document.getElementById("contact-email");
    if (contactEmail) {
      contactEmail.innerHTML = "<strong>Email:</strong> " + data.contact.email;
    }

    var contactPhone = document.getElementById("contact-phone");
    if (contactPhone) {
      contactPhone.innerHTML = "<strong>Phone:</strong> " + data.contact.phone;
    }

    var contactAddress = document.getElementById("contact-address");
    if (contactAddress) {
      contactAddress.innerHTML = "<strong>Address:</strong> " + data.contact.address;
    }

    var contactMap = document.getElementById("contact-map");
    if (contactMap) {
      contactMap.href = data.contact.mapsUrl;
    }

    var vision = document.getElementById("vision-statement");
    if (vision) {
      vision.textContent = data.organization.visionStatement;
    }

    var socialMap = {
      instagram: ["social-instagram", "social-link-instagram", "feed-link-instagram"],
      facebook: ["social-facebook", "social-link-facebook", "feed-link-facebook"],
      x: ["social-x", "social-link-x", "feed-link-x"],
      whatsapp: ["social-whatsapp", "social-link-whatsapp", "feed-link-whatsapp"]
    };

    Object.keys(socialMap).forEach(function (network) {
      var url = data.social[network];
      socialMap[network].forEach(function (id) {
        var element = document.getElementById(id);
        if (element) {
          element.href = url;
        }
      });
    });
  }

  function wireSearch() {
    var programSearch = document.getElementById("program-search");
    if (programSearch) {
      programSearch.addEventListener("input", function () {
        renderPrograms(programSearch.value);
      });
    }

    var newsSearch = document.getElementById("news-search");
    if (newsSearch) {
      newsSearch.addEventListener("input", function () {
        renderNews(newsSearch.value);
      });
    }
  }

  function wireNavigation() {
    var toggle = document.getElementById("mobile-toggle");
    var links = document.getElementById("nav-links");
    if (!toggle || !links) {
      return;
    }
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
  }

  function wireChat() {
    var chatToggle = document.getElementById("chat-toggle");
    var chatPanel = document.getElementById("chat-panel");
    if (!chatToggle || !chatPanel) {
      return;
    }
    chatToggle.addEventListener("click", function () {
      chatPanel.classList.toggle("open");
    });
  }

  function wireModal() {
    var closeButton = document.getElementById("close-modal");
    var modal = document.getElementById("registration-modal");
    if (closeButton) {
      closeButton.addEventListener("click", closeRegistration);
    }
    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target === modal) {
          closeRegistration();
        }
      });
    }
  }

  function observeReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach(function (el) { observer.observe(el); });
  }

  function addRevealClasses() {
    var sections = document.querySelectorAll(
      ".section, .hero, .stats-grid, .about-grid, .program-grid, .impact-grid, .news-grid, .events-grid, .partners-grid, .forms-grid, .gallery-grid, .donate-grid, .social-feed-grid, .leadership-grid, .footer"
    );
    sections.forEach(function (el) {
      if (!el.classList.contains("reveal")) {
        el.classList.add("reveal");
      }
    });
  }

  async function init() {
    await loadSiteData();
    populateGlobalInfo();
    renderObjectives();
    renderLeadership();
    renderStats();
    renderPrograms();
    renderTestimonials();
    renderPartners();
    renderGallery();
    renderNews();
    renderSocialFeed();
    renderEvents();
    renderDonate();
    renderResources();
    wireSearch();
    wireForms();
    wireNavigation();
    wireChat();
    wireModal();
    observeStatSection();
    addRevealClasses();
    observeReveal();
  }

  init();
})();
