function loadRides() {
    const raw = localStorage.getItem("cycling_rides");
    return raw ? JSON.parse(raw) : [];
}

function saveRides(rides) {
    localStorage.setItem("cycling_rides", JSON.stringify(rides));
}

function addRide(ride) {
    const rides = loadRides();
    rides.push(ride);
    saveRides(rides);
}

function deleteRideById(id) {
    const rides = loadRides().filter(r => r.id !== id);
    saveRides(rides);
}

function seedSampleDataIfEmpty() {
  const rides = loadRides();

  if (rides.length === 0) {
    const sample = [
      {
        id: Date.now(),
        user: "Dimitris",
        date: "2026-03-10",
        distanceKm: 12,
        durationMin: 40,
        routeName: "Kifisia Park",
        notes: "Morning ride"
      },
      {
        id: Date.now() + 1,
        user: "Dimitris",
        date: "2026-03-12",
        distanceKm: 8,
        durationMin: 30,
        routeName: "City Center",
        notes: ""
      }
    ];

    saveRides(sample);
  }
}
