(function () {
  var data = window.RVData.getSiteData();
  var submissionsKey = "rv_site_submissions";

  function showStatus(formOrElement) {
    var status =
      formOrElement.classList && formOrElement.classList.contains("status")
        ? formOrElement
        : formOrElement.querySelector(".status");

    if (!status) {
      return;
    }
    status.classList.add("visible");
    window.setTimeout(function () {
      status.classList.remove("visible");
    }, 2500);
  }

  function saveData() {
    window.RVData.setSiteData(data);
  }

  function renderStatInputs() {
    var statsForm = document.getElementById("stats-form");
    if (!statsForm) {
      return;
    }

    statsForm.innerHTML = data.impactStats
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

  function wireStatsSave() {
    var saveButton = document.getElementById("save-stats-btn");
    var statsForm = document.getElementById("stats-form");
    var status = document.getElementById("stats-status");

    if (!saveButton || !statsForm) {
      return;
    }

    saveButton.addEventListener("click", function () {
      data.impactStats = data.impactStats.map(function (stat, index) {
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

      saveData();
      if (status) {
        showStatus(status);
      }
    });
  }

  function wirePartnerForm() {
    var form = document.getElementById("partner-form");
    if (!form) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var formData = new FormData(form);
      var country = (formData.get("country") || "").toString().trim();
      var name = (formData.get("name") || "").toString().trim();
      var description = (formData.get("description") || "").toString().trim();
      var website = (formData.get("website") || "").toString().trim() || "#";

      if (!country || !name || !description) {
        return;
      }

      var countryGroup = data.partners.find(function (entry) {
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

      saveData();
      showStatus(form);
      form.reset();
    });
  }

  function wireNewsForm() {
    var form = document.getElementById("news-form");
    if (!form) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var formData = new FormData(form);
      data.news.unshift({
        title: (formData.get("title") || "").toString(),
        date: (formData.get("date") || "").toString(),
        excerpt: (formData.get("excerpt") || "").toString()
      });
      saveData();
      showStatus(form);
      form.reset();
    });
  }

  function wireEventsForm() {
    var form = document.getElementById("events-form");
    if (!form) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var formData = new FormData(form);
      data.events.push({
        title: (formData.get("title") || "").toString(),
        date: (formData.get("date") || "").toString(),
        location: (formData.get("location") || "").toString(),
        registrationOpen: formData.get("registrationOpen") === "on"
      });
      saveData();
      showStatus(form);
      form.reset();
    });
  }

  function readSubmissions() {
    var raw = localStorage.getItem(submissionsKey);
    if (!raw) {
      return [];
    }
    try {
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function refreshSubmissionCount() {
    var node = document.getElementById("submission-count");
    if (!node) {
      return;
    }
    var submissions = readSubmissions();
    node.textContent = "Stored inquiries: " + submissions.length;
  }

  function downloadSubmissions() {
    var button = document.getElementById("download-submissions");
    if (!button) {
      return;
    }
    button.addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(readSubmissions(), null, 2)], {
        type: "application/json"
      });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = "rising-voices-inquiries.json";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });
  }

  function resetWebsiteData() {
    var button = document.getElementById("reset-data");
    if (!button) {
      return;
    }
    button.addEventListener("click", function () {
      window.RVData.resetSiteData();
      localStorage.removeItem(submissionsKey);
      window.location.reload();
    });
  }

  function init() {
    renderStatInputs();
    wireStatsSave();
    wirePartnerForm();
    wireNewsForm();
    wireEventsForm();
    refreshSubmissionCount();
    downloadSubmissions();
    resetWebsiteData();
  }

  init();
})();
