// Simulated district performance data
const districtData = {
  Bhopal: { people: 12540, wages: "₹2.4 Cr", workdays: 68900 },
  Indore: { people: 11200, wages: "₹2.1 Cr", workdays: 63000 },
  Gwalior: { people: 9800, wages: "₹1.9 Cr", workdays: 59000 },
  Jabalpur: { people: 13500, wages: "₹2.6 Cr", workdays: 72000 },
};

// Detect user location (mocked)
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      document.getElementById("districtName").textContent =
        "Detected near: Bhopal District";
      updateStats("Bhopal");
    },
    () => {
      document.getElementById("districtName").textContent =
        "Unable to detect automatically. Please select manually.";
    }
  );
}

// Update dashboard when district changes
document.getElementById("districtSelect").addEventListener("change", (e) => {
  const district = e.target.value;
  if (district) {
    document.getElementById("districtName").textContent = district + " District";
    updateStats(district);
  }
});

function updateStats(district) {
  const data = districtData[district];
  document.getElementById("peopleCount").textContent = data.people.toLocaleString();
  document.getElementById("wagesPaid").textContent = data.wages;
  document.getElementById("workdays").textContent = data.workdays.toLocaleString();

  // Adjust comparison bar dynamically
  const perf = (data.workdays / 80000) * 100;
  document.getElementById("districtBar").style.width = `${perf}%`;
}

// Simple chart (trend simulation)
const ctx = document.getElementById("trendChart");
new Chart(ctx, {
  type: "line",
  data: {
    labels: ["May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    datasets: [
      {
        label: "Workdays Generated",
        data: [50000, 52000, 58000, 62000, 67000, 68900],
        borderColor: "#2563eb",
        backgroundColor: "rgba(37,99,235,0.2)",
        tension: 0.3,
        fill: true,
      },
    ],
  },
  options: {
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } },
  },
});
