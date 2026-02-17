const form = document.getElementById("user-form");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");
const toggleForm = document.getElementById("toggle-form");
const message = document.getElementById("message");

const registerFields = document.getElementById("register-fields");
const loginFields = document.getElementById("login-fields");

let isLogin = false;

function getUsers() {
  const users = localStorage.getItem("users");
  return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const users = getUsers();

  if (isLogin) {
    // LOGIN
    const gmail = document.getElementById("login-gmail").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const user = users.find(u => u.gmail === gmail && u.password === password);

    if (user) {
      message.style.color = "green";
      message.textContent = `Welcome back, ${user.name}!`;
      setTimeout(() => {
        window.location.href = "index copy.html"; // Redirect to another page
      }, 1000);
    } else {
      message.style.color = "red";
      message.textContent = "Invalid Gmail or Password.";
    }

  } else {
    // REGISTER
    const name = document.getElementById("name").value.trim();
    const gmail = document.getElementById("gmail").value.trim().toLowerCase();
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const password = document.getElementById("password").value;

    if (!name || !gmail || !age || !gender || !password) {
      message.style.color = "red";
      message.textContent = "Please fill all fields.";
      return;
    }

    const exists = users.some(u => u.gmail === gmail);
    if (exists) {
      message.style.color = "red";
      message.textContent = "Gmail already registered.";
      return;
    }

    const newUser = { name, gmail, age, gender, password };
    users.push(newUser);
    saveUsers(users);

    message.style.color = "green";
    message.textContent = "Registration successful! Redirecting to login...";
    form.reset();

    // Switch to login mode automatically
    setTimeout(() => {
      switchToLogin();
    }, 1000);
  }
});

toggleForm.addEventListener("click", function (e) {
  e.preventDefault();
  isLogin = !isLogin;
  updateFormMode();
});

function switchToLogin() {
  isLogin = true;
  updateFormMode();
}

function updateFormMode() {
  formTitle.textContent = isLogin ? "Login" : "Register";
  submitBtn.textContent = isLogin ? "Login" : "Register";
  toggleForm.textContent = isLogin ? "Register here" : "Login here";

  document.getElementById("toggle-link").childNodes[0].textContent =
    isLogin ? "Don't have an account? " : "Already have an account? ";

  registerFields.style.display = isLogin ? "none" : "block";
  loginFields.style.display = isLogin ? "block" : "none";
  message.textContent = "";

  form.reset();
}
