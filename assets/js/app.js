const rupee = (value) => `₹${value.toLocaleString("en-IN")}`;

const chartColors = {
  blue: "#0ea5e9",
  orange: "#f97316",
  green: "#16a34a",
  red: "#ef4444",
  slate: "#64748b",
  dark: "#0f172a"
};

const tableRow = (values) => `<tr>${values.map((v) => `<td>${v}</td>`).join("")}</tr>`;

function animateCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  counters.forEach((counter) => {
    const target = Number(counter.getAttribute("data-counter"));
    const isMoney = target > 100000;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 80));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = isMoney ? rupee(current) : current.toLocaleString("en-IN");
    }, 16);
  });
}

function createChart(id, config) {
  const element = document.getElementById(id);
  if (!element || typeof Chart === "undefined") return;
  new Chart(element, config);
}

function renderDashboard() {
  createChart("dashboardAttendanceChart", {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      datasets: [
        {
          label: "Presence %",
          data: [88, 92, 91, 93, 90, 89],
          borderColor: chartColors.blue,
          tension: 0.35,
          fill: true,
          backgroundColor: "rgba(14, 165, 233, 0.15)"
        }
      ]
    },
    options: { responsive: true, plugins: { legend: { display: false } } }
  });

  createChart("dashboardStockChart", {
    type: "bar",
    data: {
      labels: ["Stationery", "IT Gear", "Furniture", "Cleaning", "Pantry"],
      datasets: [
        { label: "In", data: [180, 82, 45, 108, 120], backgroundColor: chartColors.green },
        { label: "Out", data: [160, 78, 39, 97, 114], backgroundColor: chartColors.orange }
      ]
    },
    options: { responsive: true }
  });
}

function renderAttendancePage() {
  createChart("attendanceChart", {
    type: "bar",
    data: {
      labels: ["W1", "W2", "W3", "W4"],
      datasets: [
        { label: "Attendance %", data: [89, 92, 94, 91], backgroundColor: chartColors.blue }
      ]
    },
    options: { responsive: true, plugins: { legend: { display: false } } }
  });

  createChart("deptChart", {
    type: "doughnut",
    data: {
      labels: ["HR", "Operations", "Finance", "Tech", "Admin"],
      datasets: [
        { data: [93, 90, 95, 88, 91], backgroundColor: ["#0ea5e9", "#f97316", "#10b981", "#6366f1", "#e11d48"] }
      ]
    }
  });

  const rows = [
    ["Ananya Roy", "HR", "2026-04-05", '<span class="chip positive">Present</span>', "09:04", "18:01"],
    ["Rohit Das", "Tech", "2026-04-05", '<span class="chip warning">Late</span>', "09:31", "18:28"],
    ["Puja Sen", "Finance", "2026-04-05", '<span class="chip positive">Present</span>', "08:56", "17:44"],
    ["Arman Ali", "Operations", "2026-04-05", '<span class="chip neutral">Leave</span>', "-", "-"],
    ["Mia Sharma", "Admin", "2026-04-05", '<span class="chip positive">Present</span>', "09:12", "18:02"]
  ];
  const body = document.querySelector("#attendanceTable tbody");
  if (body) body.innerHTML = rows.map(tableRow).join("");
}

function renderOperationsPage() {
  createChart("arrivalDepartureChart", {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      datasets: [
        { label: "Avg Arrival", data: [9.08, 9.11, 9.02, 9.16, 9.2, 9.12], borderColor: chartColors.blue, tension: 0.3 },
        { label: "Avg Departure", data: [18.03, 18.2, 18.07, 18.11, 18.25, 17.54], borderColor: chartColors.orange, tension: 0.3 }
      ]
    }
  });

  createChart("lateChart", {
    type: "bar",
    data: {
      labels: ["HR", "Operations", "Finance", "Tech", "Admin"],
      datasets: [{ data: [3, 8, 2, 7, 4], label: "Late Count", backgroundColor: chartColors.red }]
    },
    options: { plugins: { legend: { display: false } } }
  });

  const rows = [
    ["Ananya Roy", "2026-04-05", "09:04", "18:01", "General", "On Time"],
    ["Rohit Das", "2026-04-05", "09:31", "18:28", "General", "Late Arrival"],
    ["Puja Sen", "2026-04-05", "08:56", "17:44", "General", "Early Exit"],
    ["Karan Mehta", "2026-04-05", "09:10", "19:05", "Extended", "Overtime"],
    ["Mia Sharma", "2026-04-05", "09:12", "18:02", "General", "On Time"]
  ];
  const body = document.querySelector("#operationsTable tbody");
  if (body) body.innerHTML = rows.map(tableRow).join("");
}

function renderStockPage() {
  createChart("stockChart", {
    type: "bar",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr"],
      datasets: [
        { label: "Stock In", data: [520, 490, 610, 560], backgroundColor: chartColors.green },
        { label: "Stock Out", data: [480, 470, 600, 540], backgroundColor: chartColors.orange }
      ]
    }
  });

  createChart("categoryChart", {
    type: "pie",
    data: {
      labels: ["Stationery", "IT", "Furniture", "Pantry", "Utilities"],
      datasets: [{ data: [26, 22, 18, 20, 14], backgroundColor: ["#0284c7", "#f97316", "#10b981", "#8b5cf6", "#ef4444"] }]
    }
  });

  const rows = [
    ["Printer Paper A4", "Stationery", 220, 190, 30, '<span class="chip warning">Low</span>'],
    ["Mouse Wireless", "IT", 45, 27, 18, '<span class="chip positive">Healthy</span>'],
    ["Office Chair", "Furniture", 12, 9, 3, '<span class="chip warning">Low</span>'],
    ["Coffee Powder", "Pantry", 38, 29, 9, '<span class="chip positive">Healthy</span>'],
    ["Cleaning Liquid", "Utilities", 40, 17, 23, '<span class="chip positive">Healthy</span>']
  ];
  const body = document.querySelector("#stockTable tbody");
  if (body) body.innerHTML = rows.map(tableRow).join("");
}

function renderSalaryPage() {
  createChart("salaryTrendChart", {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr"],
      datasets: [
        {
          label: "Payroll Cost",
          data: [4580000, 4725000, 4790000, 4850000],
          borderColor: chartColors.dark,
          backgroundColor: "rgba(15, 23, 42, 0.1)",
          fill: true,
          tension: 0.3
        }
      ]
    }
  });

  createChart("salaryDeptChart", {
    type: "doughnut",
    data: {
      labels: ["Tech", "Operations", "Finance", "HR", "Admin"],
      datasets: [{ data: [38, 24, 17, 12, 9], backgroundColor: ["#0ea5e9", "#f97316", "#16a34a", "#6366f1", "#f43f5e"] }]
    }
  });

  const rows = [
    ["Ananya Roy", "HR", rupee(82000), rupee(5000), rupee(1800), rupee(85200)],
    ["Rohit Das", "Tech", rupee(124000), rupee(12000), rupee(4300), rupee(131700)],
    ["Puja Sen", "Finance", rupee(105000), rupee(7000), rupee(2600), rupee(109400)],
    ["Karan Mehta", "Operations", rupee(96000), rupee(6000), rupee(2500), rupee(99500)],
    ["Mia Sharma", "Admin", rupee(72000), rupee(3000), rupee(1400), rupee(73600)]
  ];
  const body = document.querySelector("#salaryTable tbody");
  if (body) body.innerHTML = rows.map(tableRow).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  animateCounters();
  renderDashboard();
  renderAttendancePage();
  renderOperationsPage();
  renderStockPage();
  renderSalaryPage();
});
