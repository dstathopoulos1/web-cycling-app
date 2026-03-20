requireLogin();

// Logout
document.getElementById("logoutLink").addEventListener("click", (e) => {
    e.preventDefault();
    logout();
});

const currentUser = getCurrentUser();
const select = document.getElementById("routeSelect");
const mapFrame = document.getElementById("mapFrame");

// Load only rides of current user
const rides = loadRides().filter(r => r.user === currentUser);

// Remove duplicates by route name (optional but nice)
const uniqueRoutes = [...new Set(rides.map(r => r.routeName))];

if (uniqueRoutes.length === 0) {
    select.innerHTML = `<option>No routes available</option>`;
} else {
    select.innerHTML = uniqueRoutes
        .map(r => `<option value="${r}">${r}</option>`)
        .join("");

    updateMap(uniqueRoutes[0]);
}

select.addEventListener("change", () => {
    updateMap(select.value);
});

function updateMap(routeName) {
    // Simple Google Maps search embed (no API key needed)
    const query = encodeURIComponent(routeName);
    mapFrame.src = `https://www.google.com/maps?q=${query}&output=embed`;
}
