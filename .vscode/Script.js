const rovers = [
  { id: "R-01", zone: "Library",      status: "Online", battery: 92, temperature: 32, sonar: 120, speed: 1.2, distance: 2.4 },
  { id: "R-02", zone: "Admin-Block",  status: "Offline", battery: 67, temperature: 32, sonar: 110, speed: 1.4, distance: 3.6 },
  { id: "R-03", zone: "R&D-Block",    status: "Online", battery: 57, temperature: 32, sonar: 98,  speed: 1.6, distance: 2.8 },
  { id: "R-04", zone: "Hostel Gate",  status: "Online", battery: 89, temperature: 32, sonar: 78,  speed: 1.7, distance: 3.5 },
  { id: "R-05", zone: "Food Court",   status: "Online", battery: 56, temperature: 32, sonar: 56,  speed: 1.2, distance: 7.1 },
  { id: "R-06", zone: "Sports arena", status: "Online", battery: 78, temperature: 32, sonar: 89,  speed: 1.9, distance: 4.1 },
];

let selectedRover = rovers[0];
let historyData = [];

function renderFleet() {
  const body = document.getElementById("fleet-body");
  const search = document
    .getElementById("rover-search")
    ?.value.trim()
    .toLowerCase() ?? "";

  if (!body) return;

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
        historyData = [];
        seedHistory();
        updateSelectedRover();
        renderFleet();
      });

      body.appendChild(row);
    });
}

function updateDashboard() {
  const online = rovers.filter(rover => rover.status === "Online").length;
  const averageBattery =
    rovers.reduce((sum, rover) => sum + rover.battery, 0) / rovers.length;
  const distance = rovers.reduce((sum, rover) => sum + rover.distance, 0);

  const onlineCount = document.getElementById("online-count");
  const batteryDisplay = document.getElementById("average-battery");
  const distanceDisplay = document.getElementById("distance");

  if (onlineCount) onlineCount.textContent = `${online}/${rovers.length}`;
  if (batteryDisplay) batteryDisplay.textContent = `${averageBattery.toFixed(0)}%`;
  if (distanceDisplay) distanceDisplay.textContent = `${distance.toFixed(1)} km`;

  renderFleet();
}

function updateSelectedRover() {
  const label = document.getElementById("selected-rover-label");
  const battery = document.getElementById("battery-value");
  const temperature = document.getElementById("temperature-value");
  const sonar = document.getElementById("sonar-value");
  const speed = document.getElementById("speed-value");

  if (label) label.textContent = selectedRover.id;
  if (battery) battery.textContent = `${selectedRover.battery.toFixed(0)}%`;
  if (temperature) temperature.textContent = `${selectedRover.temperature.toFixed(1)}°C`;
  if (sonar) sonar.textContent = `${selectedRover.sonar.toFixed(0)} cm`;
  if (speed) speed.textContent = `${selectedRover.speed.toFixed(1)} m/s`;
}

function saveHistory() {
  historyData.push({
    timestamp: new Date(),
    battery: selectedRover.battery,
    temperature: selectedRover.temperature,
    sonar: selectedRover.sonar,
    speed: selectedRover.speed,
  });

  if (historyData.length > 30) {
    historyData.shift();
  }
}

function seedHistory() {
  const now = new Date();

  for (let i = 9; i >= 0; i--) {
    historyData.push({
      timestamp: new Date(now.getTime() - i * 60_000),
      battery: selectedRover.battery,
      temperature: selectedRover.temperature,
      sonar: selectedRover.sonar,
      speed: selectedRover.speed,
    });
  }
}

function updateClock() {
  const clock = document.getElementById("clock");
  if (clock) clock.textContent = new Date().toLocaleTimeString();
}

function startNETRA() {
  seedHistory();
  updateDashboard();
  updateSelectedRover();

  document
    .getElementById("rover-search")
    ?.addEventListener("input", renderFleet);

  updateClock();
  setInterval(updateClock, 1000);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startNETRA);
} else {
  startNETRA();
}