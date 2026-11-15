const loginView = document.getElementById("loginView");
const signupView = document.getElementById("signupView");
const brandSymbol = document.getElementById("brandSymbol");

function showView(name) {
  const signup = name === "signup";
  loginView.classList.toggle("active", !signup);
  signupView.classList.toggle("active", signup);
  brandSymbol.textContent = signup ? "✦" : "ϟ";
  document.querySelector(".auth-card").scrollIntoView({ behavior: "smooth", block: "center" });
}

document.querySelectorAll(".switch-button").forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.show));
});

document.querySelectorAll(".visibility-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    const reveal = input.type === "password";
    input.type = reveal ? "text" : "password";
    button.setAttribute("aria-pressed", String(reveal));
    button.setAttribute("aria-label", reveal ? "Hide password" : "Show password");
  });
});

document.querySelectorAll(".field input").forEach((input) => {
  const update = () => input.closest(".field").classList.toggle("has-value", input.value.length > 0);
  input.addEventListener("input", update);
  input.addEventListener("change", update);
  update();
});

function setFeedback(id, message, type = "") {
  const element = document.getElementById(id);
  element.textContent = message;
  element.className = `feedback ${type}`;
}

document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  if (!email || !password) {
    setFeedback("loginFeedback", "Please enter your email address and password.", "error");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFeedback("loginFeedback", "Please enter a valid email address.", "error");
    return;
  }
  setFeedback("loginFeedback", "Demo sign-in submitted. Connect an authentication service to log in.", "success");
});

document.getElementById("signupForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const confirm = document.getElementById("confirmPassword").value;
  const terms = document.getElementById("terms").checked;

  if (!name || !email || !password || !confirm) {
    setFeedback("signupFeedback", "Please fill in all fields.", "error");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFeedback("signupFeedback", "Please enter a valid email address.", "error");
  } else if (password.length < 6) {
    setFeedback("signupFeedback", "Password must contain at least 6 characters.", "error");
  } else if (password !== confirm) {
    setFeedback("signupFeedback", "✕ Passwords do not match", "error");
  } else if (!terms) {
    setFeedback("signupFeedback", "Please agree to the Terms & Conditions and Privacy Policy.", "error");
  } else {
    setFeedback("signupFeedback", "✓ Account created successfully", "success");
  }
});

document.getElementById("forgotButton").addEventListener("click", () => {
  const email = document.getElementById("loginEmail").value.trim();
  setFeedback(
    "loginFeedback",
    email ? `Password reset can be requested for ${email} after connecting an auth service.` : "Enter your email address first to reset your password.",
    email ? "success" : "error"
  );
});

document.querySelectorAll(".social-button").forEach((button) => {
  button.addEventListener("click", () => {
    setFeedback("loginFeedback", `${button.dataset.provider} sign-in requires OAuth configuration.`, "error");
  });
});
