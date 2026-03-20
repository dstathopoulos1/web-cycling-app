requireLogin();

seedSampleDataIfEmpty();

document.getElementById("user").textContent = getCurrentUser();
document.getElementById("logoutLink").addEventListener("click", (e) => {
    e.preventDefault();
    logout();
});

const rides = loadRides();
const total = rides.length;
const last = rides[rides.length - 1];

let html = `<p><strong>Total rides:</strong> ${total}</p>`;
if (last) {
    html += `<p><strong>Last ride:</strong> ${last.date} � ${last.distanceKm} km � ${last.durationMin} min</p>`;
} else {
    html += `<p class="small">No rides yet. Add your first ride.</p>`;
}
document.getElementById("summary").innerHTML = html;
