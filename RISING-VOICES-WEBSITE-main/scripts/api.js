(function () {
  var ADMIN_TOKEN_KEY = "rv_admin_token";

  async function parseResponse(response) {
    var payload = null;
    try {
      payload = await response.json();
    } catch (error) {
      payload = null;
    }

    if (!response.ok) {
      var errorMessage =
        payload && payload.error ? payload.error : "Request failed.";
      throw new Error(errorMessage);
    }

    return payload;
  }

  async function request(path, options) {
    var response = await fetch(path, options || {});
    return parseResponse(response);
  }

  function getAdminToken() {
    return localStorage.getItem(ADMIN_TOKEN_KEY);
  }

  function setAdminToken(token) {
    localStorage.setItem(ADMIN_TOKEN_KEY, token);
  }

  function clearAdminToken() {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
  }

  async function getContent() {
    var payload = await request("/api/content");
    return payload.content;
  }

  async function submitForm(formName, fields, sourcePage) {
    return request("/api/forms/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        formName: formName,
        fields: fields,
        sourcePage: sourcePage || window.location.pathname
      })
    });
  }

  async function login(email, password) {
    var payload = await request("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password })
    });
    setAdminToken(payload.token);
    return payload;
  }

  async function saveContent(content) {
    return request("/api/content", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + getAdminToken()
      },
      body: JSON.stringify({ content: content })
    });
  }

  async function getSubmissions(limit) {
    var query = limit ? "?limit=" + encodeURIComponent(limit) : "";
    var payload = await request("/api/submissions" + query, {
      headers: {
        Authorization: "Bearer " + getAdminToken()
      }
    });
    return payload.submissions;
  }

  async function setSubmissionStatus(id, status) {
    return request("/api/submissions/" + encodeURIComponent(id) + "/status", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + getAdminToken()
      },
      body: JSON.stringify({ status: status })
    });
  }

  window.RVApi = {
    getContent: getContent,
    submitForm: submitForm,
    login: login,
    saveContent: saveContent,
    getSubmissions: getSubmissions,
    setSubmissionStatus: setSubmissionStatus,
    getAdminToken: getAdminToken,
    clearAdminToken: clearAdminToken
  };
})();
