const rovers = [
    { id: "R-01", zone: "Library", status: "Online", battery: 99, 
      temperature: 32, sonar: 120, speed: 1.2, distance: 2.4 },
    { id: "R-02", zone: "Admin Block", status: "Online", battery: 78, 
      temperature: 35, sonar: 95, speed: 0.9, distance: 1.8 },
    { id: "R-03", zone: "R&D Block", status: "Online", battery: 99, 
      temperature: 38, sonar: 140, speed: 1.5, distance: 3.1 },
    { id: "R-04", zone: "Hostel Gate", status: "Online", battery: 84, 
      temperature: 33, sonar: 110, speed: 1.1, distance: 2.0 },
    { id: "R-05", zone: "Food Court", status: "Online", battery: 84, 
      temperature: 41, sonar: 75, speed: 0.7, distance: 1.5 },
    { id: "R-06", zone: "Sports Arena", status: "Online", battery: 89, 
      temperature: 31, sonar: 160, speed: 1.3, distance: 2.8 },
    { id: "R-07", zone: "Parking Lot", status: "Online", battery: 72, 
      temperature: 36, sonar: 130, speed: 1.0, distance: 2.2 },
    { id: "R-08", zone: "Auditorium", status: "Online", battery: 99, 
      temperature: 39, sonar: 150, speed: 1.4, distance: 2.9 },
    { id: "R-09", zone: "Main Entrance", status: "Online", battery: 80, 
      temperature: 34, sonar: 100, speed: 1.2, distance: 2.5 }
];
// Stores the currently selected rover (R-01 is selected initially)
let selectedRover = rovers[0];
let historyData = [];
// Displays rovers in the fleet table, with search and selection
function renderFleet() {
    const body = document.getElementById("fleet-body");
    if (!body) return;
    const searchBox = document.getElementById("rover-search");
    const search = searchBox ? searchBox.value.trim().toLowerCase() : "";
    // Clears the previous table contents
    body.innerHTML = "";
    // Filters rovers by ID or zone name
    rovers
        .filter(rover =>
            rover.id.toLowerCase().includes(search) ||
            rover.zone.toLowerCase().includes(search)
        )
        .forEach(rover => {
            const row = document.createElement("tr");
            if (rover.id === selectedRover.id) {
                row.classList.add("selected-rover");
            }
            row.innerHTML = `
                <td>${rover.id}</td>
                <td>${rover.zone}</td>
                <td>${rover.status}</td>
                <td>${rover.battery.toFixed(0)} %</td>
                <td>${rover.temperature.toFixed(1)} °C</td>
                <td>${rover.sonar.toFixed(0)} m</td>
                <td>${rover.speed.toFixed(1)} m/s</td>
            `;
            // Clicking a row selects that rover
            row.addEventListener("click", () => {
                selectedRover = rover;
                renderFleet();
            });

            body.appendChild(row);
        });
}
// Writes text into an element only if it exists
function setText(id, text) {
    const element = document.getElementById(id);
    if (element) element.textContent = text;
}
// Updates the summary cards and the table
function updateDashboard() {
    const online = rovers.filter(rover => rover.status === "Online").length;
    const averageBattery = rovers.reduce((sum, rover) => sum + rover.battery, 0) / rovers.length;
    const distance = rovers.reduce((sum, rover) => sum + rover.distance, 0);
    setText("online-count", `${online} / ${rovers.length}`);
    setText("average-battery", `${averageBattery.toFixed(0)} %`);
    setText("total-distance", `${distance.toFixed(1)} km`);
    renderFleet();
}
// Shows the current time
function updateClock() {
    setText("clock", new Date().toLocaleTimeString());
}
// Runs after the HTML has loaded
document.addEventListener("DOMContentLoaded", () => {
    const searchBox = document.getElementById("rover-search");
    if (searchBox) searchBox.addEventListener("input", renderFleet);
    updateDashboard();
    updateClock();
    setInterval(updateClock, 1000);
});