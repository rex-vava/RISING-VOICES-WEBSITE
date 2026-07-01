(function () {
  var data = window.RVData.getSiteData();
  var slug = document.body.getAttribute("data-program");

  function programBySlug() {
    return data.programs.find(function (item) {
      return item.slug === slug;
    });
  }

  function persistSubmission(payload) {
    var key = "rv_site_submissions";
    var existing = localStorage.getItem(key);
    var parsed = [];
    if (existing) {
      try {
        parsed = JSON.parse(existing);
      } catch (error) {
        parsed = [];
      }
    }
    parsed.push(payload);
    localStorage.setItem(key, JSON.stringify(parsed));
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

    heading.textContent = program.title;
    summary.textContent = program.summary;
    image.src = program.image;
    image.alt = program.title;
    testimonial.textContent = '"' + program.testimonial + '"';
    vision.textContent = data.organization.visionStatement;

    outcomes.innerHTML = program.outcomes
      .map(function (item) {
        return "<li>" + item + "</li>";
      })
      .join("");
  }

  function wireForm() {
    var form = document.getElementById("program-registration-form");
    if (!form) {
      return;
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var fields = {};
      var formData = new FormData(form);
      formData.forEach(function (value, key) {
        fields[key] = value;
      });
      persistSubmission({
        form: "Program Registration",
        submittedAt: new Date().toISOString(),
        fields: fields
      });
      var status = form.querySelector(".status");
      if (status) {
        status.classList.add("visible");
      }
      form.reset();
      window.setTimeout(function () {
        if (status) {
          status.classList.remove("visible");
        }
      }, 3000);
    });
  }

  render();
  wireForm();
})();
