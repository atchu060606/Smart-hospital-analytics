const API_URL = "http://localhost:5000/api/dashboard";


// Put text into an element, if it exists on the page
function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}


// Request the dashboard data from the backend
function fetchDashboard() {
    return fetch(API_URL).then(response => {
        if (!response.ok) {
            throw new Error("Backend response failed: " + response.status);
        }
        return response.json();
    });
}


function showStatus(message, isError) {
    const status = document.getElementById("connectionStatus");

    if (status) {
        status.textContent = message;
        status.classList.toggle("error", isError);
    }
}


// Fill the overview cards and the beds resource card
function loadDashboard() {
    return fetchDashboard()
        .then(data => {
            setText("totalPatients", data.totalPatients);
            setText("admittedPatients", data.admittedPatients);
            setText("dischargedPatients", data.dischargedPatients);
            setText("doctorsAvailable", data.doctorsAvailable);
            setText("bedsAvailable", data.bedsAvailable);
            setText("beds", data.bedsAvailable);
            setText("waitingTime", data.waitingTime + " min");
            setText("bedOccupancy", data.bedOccupancy + "%");

            showStatus("Data loaded from the backend at " + new Date().toLocaleTimeString() + ".", false);
        })
        .catch(error => {
            console.error("Backend connection error:", error);
            showStatus("Cannot reach the backend. Start it with \"node server.js\", then reload this page.", true);
        });
}


// Update beds from backend
function updateBeds() {
    const button = document.getElementById("updateBedsBtn");
    button.disabled = true;

    fetchDashboard()
        .then(data => {
            setText("beds", data.bedsAvailable);
            setText("bedsAvailable", data.bedsAvailable);
            setText("bedsNote", "Checked at " + new Date().toLocaleTimeString());
        })
        .catch(error => {
            console.error("Error updating beds:", error);
            setText("bedsNote", "Update failed. Is the backend running?");
        })
        .finally(() => {
            button.disabled = false;
        });
}


// Update ICU count (sample value, the backend does not provide ICU data)
function updateICU() {
    setText("icu", "10");
}


// Update ambulance count (sample value, the backend does not provide ambulance data)
function updateAmbulance() {
    setText("ambulance", "6");
}


// Demo only: no notification service is connected
function sendAlert() {
    setText("alertMessage", "Demo only: no alert was sent. Contact emergency staff directly.");
}


// Build a chart from the list of values shown under it
function createChart(canvasId, listId, type, label) {
    const canvas = document.getElementById(canvasId);

    if (!canvas) {
        return;
    }

    if (typeof Chart === "undefined") {
        // Chart.js did not load: hide the empty area, the list still shows the data
        canvas.parentElement.hidden = true;
        return;
    }

    const rows = Array.from(document.querySelectorAll("#" + listId + " > div"));

    new Chart(canvas, {
        type: type,
        data: {
            labels: rows.map(row => row.querySelector("dt").textContent),
            datasets: [{
                label: label,
                data: rows.map(row => Number(row.querySelector("dd").dataset.value)),
                backgroundColor: "#2563eb",
                borderColor: "#2563eb",
                borderWidth: type === "line" ? 2 : 0,
                borderRadius: 4,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false } },
                y: { beginAtZero: true, title: { display: true, text: label } }
            }
        }
    });
}


document.addEventListener("DOMContentLoaded", function () {

    // Connect the buttons
    document.getElementById("updateBedsBtn").addEventListener("click", updateBeds);
    document.getElementById("updateICUBtn").addEventListener("click", updateICU);
    document.getElementById("updateAmbulanceBtn").addEventListener("click", updateAmbulance);
    document.getElementById("alertBtn").addEventListener("click", sendAlert);

    createChart("patientChart", "patientData", "bar", "Number of Patients");
    createChart("waitingChart", "waitingData", "line", "Average Waiting Time (minutes)");

    loadDashboard();

});
