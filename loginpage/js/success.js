// Prevent access if not logged in
if (localStorage.getItem("loggedIn") !== "true") {
  window.location.href = "index.html";
}

function goToDashboard() {
  window.location.href = "dashboard.html";
}