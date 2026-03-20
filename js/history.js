requireLogin();

// Logout
document.getElementById("logoutLink").addEventListener("click", (e) => {
    e.preventDefault();
    logout();
});

const currentUser = getCurrentUser();
document.getElementById("user").textContent = currentUser;

function render() {
    const listDiv = document.getElementById("list");
    const emptyP = document.getElementById("empty");

    // load all rides, then filter by user
    const rides = loadRides().filter(r => r.user === currentUser);

    // Sort newest first (simple and clear)
    rides.sort((a, b) => b.id - a.id);

    if (rides.length === 0) {
        listDiv.innerHTML = "";
        emptyP.textContent = "No rides yet. Go to “Add Ride” to add your first one.";
        return;
    }

    emptyP.textContent = "";

    let html = "";
    for (const r of rides) {
        const avgSpeed = (r.distanceKm / (r.durationMin / 60)).toFixed(1); // km/h

        html += `
      <div class="card" style="border:1px solid #eee;">
        <div style="display:flex; justify-content:space-between; gap:12px; align-items:flex-start;">
          <div>
            <strong>${r.date}</strong> — ${r.routeName}<br/>
            <span class="small">
              Distance: <strong>${r.distanceKm}</strong> km |
              Duration: <strong>${r.durationMin}</strong> min |
              Avg speed: <strong>${avgSpeed}</strong> km/h
            </span>
            ${r.notes ? `<div class="small" style="margin-top:6px;">Notes: ${r.notes}</div>` : ``}
          </div>
          <button class="btn" data-del="${r.id}">Delete</button>
        </div>
      </div>
    `;
    }

    listDiv.innerHTML = html;

    // Attach delete handlers
    document.querySelectorAll("button[data-del]").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = Number(btn.getAttribute("data-del"));
            if (!confirm("Delete this ride?")) return;

            // delete globally by id, then re-render
            deleteRideById(id);
            render();
        });
    });
}

render();
