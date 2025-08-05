// messages
const MESSAGES = {
  loggingIn: "🔄 Logging in...",
  success: "✅ Login successful!",
  invalid: "❌ Invalid credentials.",
  error: "❌ Network error.",
};

// mock credentials
const TEST_CREDENTIALS = {
  email: "test@example.com",
  password: "password123",
};

// login form
document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = e.target.email.value.trim();
  const password = e.target.password.value;

  const message = document.getElementById("message");
  message.className = "";
  message.textContent = MESSAGES.loggingIn;

  try {
    const response = await mockLogin(email, password);

    if (response.ok) {
      message.textContent = MESSAGES.success;
      message.className = "success";
    } else {
      message.textContent = MESSAGES.invalid;
    }
  } catch (err) {
    message.textContent = MESSAGES.error;
  }
});

// mock login
function mockLogin(email, password) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const isValid =
        email === TEST_CREDENTIALS.email &&
        password === TEST_CREDENTIALS.password;
      resolve({ ok: isValid });
    }, 1000);
  });
}
