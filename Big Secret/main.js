const RESET_ACCOUNT = true;

if (RESET_ACCOUNT || !localStorage.getItem("accounts")) {
  const accounts = [
    { email: "OPEN@gmail.com", password: "HELLOBABY" }
  ];
  localStorage.setItem("accounts", JSON.stringify(accounts));
}

function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please enter email and password");
    return;
  }

  const accounts = JSON.parse(localStorage.getItem("accounts")) || [];

  const user = accounts.find(
    acc => acc.email === email && acc.password === password
  );

  if (user) {
    localStorage.setItem("loggedInUser", email);
    alert("Login successful!");
    window.location.href = "next.html";
  } else {
    alert("Invalid email or password");
  }
}