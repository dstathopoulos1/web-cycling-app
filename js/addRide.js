requireLogin();

// Logout
document.getElementById("logoutLink").addEventListener("click", (e) => {
    e.preventDefault();
    logout();
});

// Default date = today
document.getElementById("date").value = new Date().toISOString().slice(0, 10);

function showMsg(text) {
    document.getElementById("msg").textContent = text;
}

document.getElementById("saveBtn").addEventListener("click", () => {
    const date = document.getElementById("date").value;
    const distanceKm = Number(document.getElementById("distanceKm").value);
    const durationMin = Number(document.getElementById("durationMin").value);
    const routeName = document.getElementById("routeName").value.trim();
    const notes = document.getElementById("notes").value.trim();

    // Simple validation (AQA-level)
    if (!date) return showMsg("Please select a date.");
    if (!routeName) return showMsg("Please enter a route name.");
    if (!(distanceKm > 0)) return showMsg("Distance must be greater than 0.");
    if (!(durationMin > 0)) return showMsg("Duration must be greater than 0.");

    const ride = {
        id: Date.now(),              // simple unique id
        user: getCurrentUser(),      // link ride to current user (simple approach)
        date,
        distanceKm,
        durationMin,
        routeName,
        notes
    };

    addRide(ride);

    showMsg("Ride saved! Redirecting to History...");
    setTimeout(() => {
        window.location.href = "history.html";
    }, 700);
});
