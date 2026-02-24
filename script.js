const dashboard = document.getElementById("dashboard");
const slider = document.getElementById("timeSlider");
const selectedHourText = document.getElementById("selectedHour");
const timezoneSelect = document.getElementById("timezoneSelect");

let timezones = [];

// Populate timezone dropdown
function loadTimezones() {
  const zones = Intl.supportedValuesOf("timeZone");
  zones.forEach(zone => {
    const option = document.createElement("option");
    option.value = zone;
    option.textContent = zone;
    timezoneSelect.appendChild(option);
  });
}

function addTimezone() {
  const zone = timezoneSelect.value;
  if (!timezones.includes(zone)) {
    timezones.push(zone);
    renderDashboard();
  }
}

function removeTimezone(zone) {
  timezones = timezones.filter(z => z !== zone);
  renderDashboard();
}

slider.addEventListener("input", () => {
  selectedHourText.textContent = slider.value + ":00";
  renderDashboard();
});

// Working hour color logic
function getColor(hour) {
  if (hour >= 9 && hour <= 17) return "green";
  if (hour >= 7 && hour < 9) return "yellow";
  if (hour > 17 && hour <= 20) return "orange";
  return "red";
}

function getTimeInZone(baseHour, zone) {
  const now = new Date();
  now.setHours(baseHour);
  now.setMinutes(0);

  const formatter = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    hour12: false,
    timeZone: zone
  });

  return parseInt(formatter.format(now));
}

function renderDashboard() {
  dashboard.innerHTML = "";

  const baseHour = parseInt(slider.value);

  timezones.forEach(zone => {
    const cityDiv = document.createElement("div");
    cityDiv.className = "city-row";

    const header = document.createElement("div");
    header.className = "city-header";
    // Clean up zone name for display
    const cityName = zone.split('/').pop().replace(/_/g, ' ');
    header.innerHTML = `<strong>${cityName}</strong>
                        <span>${getTimeInZone(baseHour, zone)}:00</span>
                        <span class="remove-link" onclick="removeTimezone('${zone}')">Remove</span>`;

    const bar = document.createElement("div");
    bar.className = "time-bar";

    for (let i = 0; i < 24; i++) {
      const localHour = getTimeInZone(i, zone);
      const hourDiv = document.createElement("div");
      hourDiv.className = `hour ${getColor(localHour)}`;

      if (i === baseHour) hourDiv.classList.add("selected");

      hourDiv.textContent = localHour; // Show the local time in that zone
      bar.appendChild(hourDiv);
    }

    cityDiv.appendChild(header);
    cityDiv.appendChild(bar);
    dashboard.appendChild(cityDiv);
  });
}

loadTimezones();