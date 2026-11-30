const rovers = [
  { id: "R-01", zone: "Library", status: "Online", battery: 92, temperature: 32, sonar: 120, speed: 1.4, distance: 2.4 },
  { id: "R-02", zone: "Admin Block", status: "Offline", battery: 67, temperature: 32, sonar: 110, speed: 1.6, distance: 2.4 },
  { id: "R-03", zone: "R&D Block", status: "Online", battery: 57, temperature: 32, sonar: 98, speed: 1.8, distance: 2.4 },
  { id: "R-04", zone: "Hostel Gate", status: "Online", battery: 89, temperature: 32, sonar: 78, speed: 1.2, distance: 2.4 },
  { id: "R-05", zone: "Food Court", status: "Offline", battery: 56, temperature: 32, sonar: 56, speed: 1.2, distance: 2.4 },
  { id: "R-06", zone: "Sports arena", status: "Online", battery: 78, temperature: 32, sonar: 89, speed: 1.2, distance: 2.4 },
];

let selectedRover = rovers[0];

function renderFleet() {
  const body = document.getElementById("fleet-body");
  if (!body) return;

  const searchInput = document.getElementById("rover-search");
  const search = searchInput ? searchInput.value.toLowerCase() : "";

  body.innerHTML = "";

  rovers
    .filter(
      rover =>
        rover.id.toLowerCase().includes(search) ||
        rover.zone.toLowerCase().includes(search)
    )
    .forEach(rover => {
      const row = document.createElement("tr");

      if (rover.id === selectedRover.id) {
        row.classList.add("selected-row");
      }

      row.innerHTML = `
        <td>${rover.id}</td>
        <td>${rover.zone}</td>
        <td>${rover.status}</td>
        <td>${rover.battery.toFixed(0)}%</td>
        <td>${rover.temperature.toFixed(1)}°C</td>
        <td>${rover.sonar.toFixed(0)} cm</td>
        <td>${rover.speed.toFixed(1)} m/s</td>
      `;

      row.addEventListener("click", () => {
        selectedRover = rover;
        renderFleet();
      });
      body.appendChild(row);

    });
}
renderFleet();

function updateDashboard() {
  const online=rovers.filter(rover=>rover.status==="Online").length;
  const averagebattery=rovers.reduce((sum, rover)=>sum+rover.averageBattery, 0)/ rovers.length;
  const distance=rovers.reduce((sum, rover)=>sum+rover.distance, 0);
  document.getElementById("online-count").textContent=`${online}/${rovers.length}`;
  document.getElementById("average-battery").textContent=averagebattery.toFixed(0)+"%";
  document.getElementById("distance").textContent=distance.toFixed(),+"km";
  renderFleet();
}
document.getElementById("rover-search").addEventListener("input", renderFleet);
window.addEventListener("load", updateDashboard);

function updateClock() {
  const clock = document.getElementById("clock");
  if (clock) {
    clock.textContent = new Date().toLocaleTimeString();
  }
}

updateClock();
setInterval(updateClock, 1000);