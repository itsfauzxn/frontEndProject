const user = {
  username: "admin",
  password: "12345"
};

if (localStorage.getItem("loggedIn") === "true") {
  window.location.href = "dashboard.html";
}

document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (username === user.username && password === user.password) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "success.html";
  } else {
    message.innerHTML = "<span class='error'>Invalid username or password.</span>";
  }
});