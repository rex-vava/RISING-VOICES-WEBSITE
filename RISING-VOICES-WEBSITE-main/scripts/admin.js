(function () {
  var data = null;
  var submissionsCache = [];

  function showStatus(target, message, isError) {
    if (!target) {
      return;
    }
    target.textContent = message || target.textContent;
    target.style.color = isError ? "#b91c1c" : "";
    target.classList.add("visible");
    window.setTimeout(function () {
      target.classList.remove("visible");
      target.style.color = "";
    }, 3000);
  }

  function getStatusFromForm(form) {
    return form ? form.querySelector(".status") : null;
  }

  function renderStatInputs() {
    var statsForm = document.getElementById("stats-form");
    if (!statsForm || !data) {
      return;
    }

    statsForm.innerHTML = (data.impactStats || [])
      .map(function (stat, index) {
        return (
          '<div class="card form-card">' +
          "<h3>" +
          stat.label +
          "</h3>" +
          '<input class="field" type="number" name="value-' +
          index +
          '" value="' +
          stat.value +
          '">' +
          '<input class="field" name="suffix-' +
          index +
          '" value="' +
          stat.suffix +
          '" placeholder="Suffix, e.g. +">' +
          '<textarea name="description-' +
          index +
          '" placeholder="Description">' +
          stat.description +
          "</textarea>" +
          "</div>"
        );
      })
      .join("");
  }

  async function persistContent() {
    if (!window.RVApi || !window.RVApi.saveContent) {
      throw new Error("Admin API not available.");
    }
    await window.RVApi.saveContent(data);
  }

  function renderSubmissionList() {
    var listNode = document.getElementById("submission-list");
    var countNode = document.getElementById("submission-count");
    if (!listNode || !countNode) {
      return;
    }

    countNode.textContent = "Stored inquiries: " + submissionsCache.length;
    if (!submissionsCache.length) {
      listNode.innerHTML = "<div>No submissions yet.</div>";
      return;
    }

    listNode.innerHTML = submissionsCache
      .map(function (item) {
        return (
          '<div class="card form-card">' +
          "<strong>" +
          item.formName +
          "</strong> | " +
          item.createdAt +
          "<br>" +
          "<span>Status: " +
          item.status +
          "</span>" +
          '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">' +
          '<button class="btn btn-outline submission-status-btn" data-id="' +
          item.id +
          '" data-status="in_progress" type="button">Mark In Progress</button>' +
          '<button class="btn btn-outline submission-status-btn" data-id="' +
          item.id +
          '" data-status="resolved" type="button">Mark Resolved</button>' +
          "</div>" +
          '<pre style="white-space:pre-wrap;background:#f8fafc;padding:8px;border-radius:8px;overflow:auto">' +
          JSON.stringify(item.fields, null, 2) +
          "</pre>" +
          "</div>"
        );
      })
      .join("");

    listNode.querySelectorAll(".submission-status-btn").forEach(function (button) {
      button.addEventListener("click", async function () {
        var id = Number(button.getAttribute("data-id"));
        var status = button.getAttribute("data-status");
        try {
          await window.RVApi.setSubmissionStatus(id, status);
          await loadSubmissions();
        } catch (error) {
          alert("Could not update status: " + error.message);
        }
      });
    });
  }

  async function loadSubmissions() {
    submissionsCache = await window.RVApi.getSubmissions(300);
    renderSubmissionList();
  }

  async function loadContentAndRender() {
    data = await window.RVApi.getContent();
    renderStatInputs();
  }

  function wireStatsSave() {
    var saveButton = document.getElementById("save-stats-btn");
    var statsForm = document.getElementById("stats-form");
    var status = document.getElementById("stats-status");
    if (!saveButton || !statsForm) {
      return;
    }

    saveButton.addEventListener("click", async function () {
      data.impactStats = (data.impactStats || []).map(function (stat, index) {
        var valueField = statsForm.querySelector('[name="value-' + index + '"]');
        var suffixField = statsForm.querySelector('[name="suffix-' + index + '"]');
        var descriptionField = statsForm.querySelector(
          '[name="description-' + index + '"]'
        );
        return {
          id: stat.id,
          label: stat.label,
          value: Number(valueField.value) || 0,
          suffix: suffixField.value || "",
          description: descriptionField.value || ""
        };
      });

      try {
        await persistContent();
        showStatus(status, "Statistics updated.", false);
      } catch (error) {
        showStatus(status, "Failed to save statistics.", true);
      }
    });
  }

  function wireObjectivesForm() {
    var form = document.getElementById("objectives-form");
    if (!form) return;
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var text = (new FormData(form).get("objective") || "").toString().trim();
      if (!text) return;
      data.objectives = data.objectives || [];
      data.objectives.push(text);
      try {
        await persistContent();
        showStatus(getStatusFromForm(form), "Objective added.", false);
        form.reset();
      } catch (error) {
        showStatus(getStatusFromForm(form), "Could not add objective.", true);
      }
    });
  }

  function wireLeadershipForm() {
    var form = document.getElementById("leadership-form");
    if (!form) return;
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var fd = new FormData(form);
      var name = (fd.get("name") || "").toString().trim();
      var title = (fd.get("title") || "").toString().trim();
      var bio = (fd.get("bio") || "").toString().trim();
      if (!name || !title || !bio) return;
      data.leadership = data.leadership || [];
      data.leadership.push({ name: name, title: title, bio: bio });
      try {
        await persistContent();
        showStatus(getStatusFromForm(form), "Leadership member added.", false);
        form.reset();
      } catch (error) {
        showStatus(getStatusFromForm(form), "Could not add member.", true);
      }
    });
  }

  function wireDonateForm() {
    var form = document.getElementById("donate-form");
    if (!form) return;
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var fd = new FormData(form);
      var amount = (fd.get("amount") || "").toString().trim();
      var label = (fd.get("label") || "").toString().trim();
      var tier = (fd.get("tier") || "").toString().trim();
      if (!amount || !label || !tier) return;
      data.donateOptions = data.donateOptions || [];
      data.donateOptions.push({ amount: amount, label: label, tier: tier });
      try {
        await persistContent();
        showStatus(getStatusFromForm(form), "Donation option added.", false);
        form.reset();
      } catch (error) {
        showStatus(getStatusFromForm(form), "Could not add option.", true);
      }
    });
  }

  function wirePartnerForm() {
    var form = document.getElementById("partner-form");
    if (!form) {
      return;
    }

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var formData = new FormData(form);
      var country = (formData.get("country") || "").toString().trim();
      var name = (formData.get("name") || "").toString().trim();
      var description = (formData.get("description") || "").toString().trim();
      var website = (formData.get("website") || "").toString().trim();
      if (!country || !name || !description) {
        return;
      }

      var countryGroup = (data.partners || []).find(function (entry) {
        return entry.country.toLowerCase() === country.toLowerCase();
      });
      if (!countryGroup) {
        countryGroup = { country: country, organizations: [] };
        data.partners.push(countryGroup);
      }
      countryGroup.organizations.push({
        name: name,
        description: description,
        website: website
      });

      try {
        await persistContent();
        showStatus(getStatusFromForm(form), "Partner added successfully.", false);
        form.reset();
      } catch (error) {
        showStatus(getStatusFromForm(form), "Could not add partner.", true);
      }
    });
  }

  function wireNewsForm() {
    var form = document.getElementById("news-form");
    if (!form) {
      return;
    }
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var formData = new FormData(form);
      data.news.unshift({
        title: (formData.get("title") || "").toString(),
        date: (formData.get("date") || "").toString(),
        excerpt: (formData.get("excerpt") || "").toString(),
        url: "#"
      });
      try {
        await persistContent();
        showStatus(getStatusFromForm(form), "Story published successfully.", false);
        form.reset();
      } catch (error) {
        showStatus(getStatusFromForm(form), "Could not publish story.", true);
      }
    });
  }

  function wireEventsForm() {
    var form = document.getElementById("events-form");
    if (!form) {
      return;
    }
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var formData = new FormData(form);
      data.events.push({
        title: (formData.get("title") || "").toString(),
        date: (formData.get("date") || "").toString(),
        location: (formData.get("location") || "").toString(),
        registrationOpen: formData.get("registrationOpen") === "on"
      });
      try {
        await persistContent();
        showStatus(getStatusFromForm(form), "Event added successfully.", false);
        form.reset();
      } catch (error) {
        showStatus(getStatusFromForm(form), "Could not add event.", true);
      }
    });
  }

  function wireDownloadSubmissions() {
    var button = document.getElementById("download-submissions");
    if (!button) {
      return;
    }
    button.addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(submissionsCache, null, 2)], {
        type: "application/json"
      });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = "rising-voices-submissions.json";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });
  }

  function wireResetData() {
    var button = document.getElementById("reset-data");
    if (!button) {
      return;
    }
    button.addEventListener("click", async function () {
      data = window.RVData.defaults;
      try {
        await persistContent();
        await loadContentAndRender();
        alert("Website content reset to defaults.");
      } catch (error) {
        alert("Failed to reset content: " + error.message);
      }
    });
  }

  function setAuthenticatedUI(isAuthenticated) {
    var dashboard = document.getElementById("admin-dashboard");
    var authSection = document.getElementById("auth-admin");
    if (dashboard) {
      dashboard.style.display = isAuthenticated ? "block" : "none";
    }
    if (authSection) {
      authSection.style.display = isAuthenticated ? "none" : "block";
    }
  }

  function wireLogout() {
    var button = document.getElementById("logout-btn");
    if (!button) {
      return;
    }
    button.addEventListener("click", function () {
      window.RVApi.clearAdminToken();
      setAuthenticatedUI(false);
    });
  }

  function wireLogin() {
    var form = document.getElementById("login-form");
    var authStatus = document.getElementById("auth-status");
    if (!form) {
      return;
    }

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var formData = new FormData(form);
      var email = (formData.get("email") || "").toString().trim();
      var password = (formData.get("password") || "").toString();

      try {
        await window.RVApi.login(email, password);
        showStatus(authStatus, "Signed in successfully.", false);
        setAuthenticatedUI(true);
        await bootstrapAdmin();
      } catch (error) {
        showStatus(authStatus, "Login failed. Check credentials.", true);
      }
    });
  }

  async function bootstrapAdmin() {
    await loadContentAndRender();
    await loadSubmissions();
    wireStatsSave();
    wireObjectivesForm();
    wireLeadershipForm();
    wirePartnerForm();
    wireNewsForm();
    wireEventsForm();
    wireDonateForm();
    wireDownloadSubmissions();
    wireResetData();
  }

  async function init() {
    wireLogin();
    wireLogout();

    if (window.RVApi.getAdminToken()) {
      setAuthenticatedUI(true);
      try {
        await bootstrapAdmin();
      } catch (error) {
        window.RVApi.clearAdminToken();
        setAuthenticatedUI(false);
      }
    } else {
      setAuthenticatedUI(false);
    }
  }

  init();
})();
