(function () {
  var data = window.RVData.getSiteData();
  var slug = document.body.getAttribute("data-program");

  function showStatus(form, message, isError) {
    var status = form.querySelector(".status");
    if (!status) {
      return;
    }
    status.textContent = message;
    status.style.color = isError ? "#b91c1c" : "";
    status.classList.add("visible");
    window.setTimeout(function () {
      status.classList.remove("visible");
      status.style.color = "";
    }, 3200);
  }

  async function loadData() {
    if (!window.RVApi || !window.RVApi.getContent) {
      return;
    }
    try {
      var remote = await window.RVApi.getContent();
      if (remote && typeof remote === "object") {
        data = remote;
      }
    } catch (error) {
      console.warn("Using local fallback for program page.", error.message);
    }
  }

  function programBySlug() {
    return (data.programs || []).find(function (item) {
      return item.slug === slug;
    });
  }

  function render() {
    var program = programBySlug();
    if (!program) {
      return;
    }

    document.title = program.title + " | Rising Voices Rwanda";
    var heading = document.getElementById("program-title");
    var summary = document.getElementById("program-summary");
    var image = document.getElementById("program-image");
    var outcomes = document.getElementById("program-outcomes");
    var testimonial = document.getElementById("program-testimonial");
    var vision = document.getElementById("program-vision");
    var programNameField = document.getElementById("program-name-field");

    heading.textContent = program.title;
    summary.textContent = program.summary;
    image.src = program.image;
    image.alt = program.title;
    if (programNameField) {
      programNameField.value = program.title;
    }
    if (testimonial) {
      testimonial.textContent = '"' + program.testimonial + '"';
    }
    if (vision) {
      vision.textContent =
        (data.organization && data.organization.visionStatement) || "";
    }

    if (outcomes) {
      outcomes.innerHTML = (program.outcomes || [])
        .map(function (item) {
          return "<li>" + item + "</li>";
        })
        .join("");
    }
  }

  function wireForm() {
    var form = document.getElementById("program-registration-form");
    if (!form) {
      return;
    }
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var fields = {};
      var formData = new FormData(form);
      formData.forEach(function (value, key) {
        fields[key] = value;
      });

      try {
        await window.RVApi.submitForm(
          "Program Registration",
          fields,
          window.location.pathname
        );
        form.reset();
        var programNameField = document.getElementById("program-name-field");
        if (programNameField) {
          programNameField.value = fields.program || "";
        }
        showStatus(
          form,
          "Thank you. Your registration interest has been submitted.",
          false
        );
      } catch (error) {
        showStatus(form, "Submission failed. Please try again.", true);
      }
    });
  }

  async function init() {
    await loadData();
    render();
    wireForm();
  }

  init();
})();
