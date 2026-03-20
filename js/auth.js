function setCurrentUser(username) {
    localStorage.setItem("cycling_user", username);
}

function getCurrentUser() {
    return localStorage.getItem("cycling_user");
}

function logout() {
    localStorage.removeItem("cycling_user");
    window.location.href = "index.html";
}

function requireLogin() {
    const u = getCurrentUser();
    if (!u) window.location.href = "index.html";
}
