let toolChartInstance = null;
let zoneChartInstance = null;

async function loadDashboard() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/dashboard/summary"
        );

        const data = await response.json();

        document.getElementById("totalZones").innerText = data.totalZones;
        document.getElementById("totalWorkshops").innerText = data.totalWorkshops;
        document.getElementById("totalTools").innerText = data.totalTools;
        document.getElementById("totalForms").innerText = data.totalForms;
        document.getElementById("totalResponses").innerText = data.totalResponses;

        createCharts();

    } catch (err) {
        console.error(err);
        alert("Failed to load dashboard. Make sure backend is running.");
    }
}

function createCharts() {
    const toolCanvas = document.getElementById("toolChart");
    const zoneCanvas = document.getElementById("zoneChart");

    if (toolChartInstance) {
        toolChartInstance.destroy();
    }

    if (zoneChartInstance) {
        zoneChartInstance.destroy();
    }

    toolChartInstance = new Chart(toolCanvas, {
        type: "bar",
        data: {
            labels: [
                "Heavy Machinery",
                "Hand Tools",
                "Wayside Inspection"
            ],
            datasets: [
                {
                    label: "Tool Demand",
                    data: [45, 30, 20],
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    zoneChartInstance = new Chart(zoneCanvas, {
        type: "doughnut",
        data: {
            labels: ["NR", "NCR", "CR", "WR"],
            datasets: [
                {
                    label: "Requests",
                    data: [35, 25, 20, 20],
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "55%",
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}

loadDashboard();