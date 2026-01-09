// Get DOM elements
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const loginBtn = document.querySelector("#loginBtn");
const logoutBtn = document.querySelector("#logoutBtn");

// Auto-fill email if stored
window.addEventListener("load", () => {
    const savedEmail = localStorage.getItem("userEmail");
    if (savedEmail) {
        emailInput.value = savedEmail;
    }
});

// Login button click
loginBtn.addEventListener("click", () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    // Validation
    if (email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    // Store data in localStorage
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    alert("Login data saved successfully");
});

// Logout button (Bonus)
logoutBtn.addEventListener("click", () => {
    localStorage.clear();
    alert("Logged out successfully");
    window.location.reload();
});
