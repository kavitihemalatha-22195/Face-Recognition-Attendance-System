
const video = document.getElementById("video");
const overlay = document.getElementById("overlay");

const cameraStatus = document.getElementById("cameraStatus");
const detectionStatus = document.getElementById("detectionStatus");

const registerMessage = document.getElementById("registerMessage");
const attendanceMessage = document.getElementById("attendanceMessage");

const personName = document.getElementById("personName");

let cameraStream = null;
let faceDetected = false;
let modelsLoaded = false;

let registeredPeople = JSON.parse(
    localStorage.getItem("registeredPeople") || "[]"
);

let attendanceRecords = JSON.parse(
    localStorage.getItem("attendanceRecords") || "[]"
);

// Load face detection model
async function loadModels() {
    try {
        const MODEL_URL =
            "https://justadummy.example/models";

        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);

        modelsLoaded = true;

    } catch (error) {
        detectionStatus.textContent =
            "Face detection model could not be loaded. Check model configuration.";
    }
}

// Start camera
document.getElementById("startCamera")
    .addEventListener("click", async () => {

        try {
            cameraStream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: false
            });

            video.srcObject = cameraStream;

            await loadModels();

            cameraStatus.textContent =
                "Camera started successfully.";

        } catch (error) {
            cameraStatus.textContent =
                "Unable to access camera. Check permissions.";
        }
    });

// Stop camera
document.getElementById("stopCamera")
    .addEventListener("click", () => {

        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());

            cameraStream = null;
            video.srcObject = null;

            faceDetected = false;

            cameraStatus.textContent = "Camera stopped.";

            const context = overlay.getContext("2d");
            context.clearRect(0, 0, overlay.width, overlay.height);
        }
    });

// Detect face
async function detectFace() {

    if (!cameraStream || !modelsLoaded) {
        faceDetected = false;
        return;
    }

    if (video.readyState < 2) return;

    const options = new faceapi.TinyFaceDetectorOptions();

    const detection = await faceapi.detectSingleFace(
        video,
        options
    );

    const context = overlay.getContext("2d");

    overlay.width = video.videoWidth;
    overlay.height = video.videoHeight;

    context.clearRect(0, 0, overlay.width, overlay.height);

    faceDetected = Boolean(detection);

    if (detection) {
        const box = detection.box;

        context.strokeStyle = "#22c55e";
        context.lineWidth = 3;

        context.strokeRect(
            box.x,
            box.y,
            box.width,
            box.height
        );

        detectionStatus.textContent =
            "Face detected. Identity is not verified.";

    } else {
        detectionStatus.textContent =
            "No face detected.";
    }
}

// Check for face periodically
setInterval(() => {
    detectFace().catch(() => {
        faceDetected = false;
    });
}, 500);

// Register person
document.getElementById("registerBtn")
    .addEventListener("click", () => {

        const name = personName.value.trim();

        if (!name) {
            registerMessage.textContent =
                "Please enter a person's name.";
            return;
        }

        if (!cameraStream || video.readyState < 2) {
            registerMessage.textContent =
                "Please start the camera first.";
            return;
        }

        if (!faceDetected) {
            registerMessage.textContent =
                "Please make sure a face is visible.";
            return;
        }

        if (registeredPeople.includes(name)) {
            registerMessage.textContent =
                "This name is already registered.";
            return;
        }

        // Demo registration only; no face template is stored.
        registeredPeople.push(name);

        localStorage.setItem(
            "registeredPeople",
            JSON.stringify(registeredPeople)
        );

        personName.value = "";

        registerMessage.textContent =
            name + " added to the demo participant list.";

        displayPeople();
    });

// Display registered people
function displayPeople() {

    const list = document.getElementById("peopleList");

    list.replaceChildren();

    registeredPeople.forEach(name => {

        const li = document.createElement("li");
        li.textContent = name;

        list.appendChild(li);
    });

    document.getElementById("totalPeople").textContent =
        registeredPeople.length;
}

// Mark attendance
document.getElementById("markAttendanceBtn")
    .addEventListener("click", () => {

        if (!cameraStream || video.readyState < 2) {
            attendanceMessage.textContent =
                "Please start the camera.";
            return;
        }

        if (!faceDetected) {
            attendanceMessage.textContent =
                "No face detected.";
            return;
        }

        attendanceMessage.textContent =
            "Face detected, but identity verification is not available in this frontend demo. Attendance was not recorded.";
    });

// Display attendance records
function displayAttendance() {

    const table = document.getElementById("attendanceTable");
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    table.replaceChildren();

    const filtered = attendanceRecords.filter(record =>
        record.name.toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        const row = table.insertRow();
        const cell = row.insertCell();

        cell.colSpan = 4;
        cell.textContent = "No attendance records found.";

    } else {

        filtered.forEach(record => {

            const row = table.insertRow();

            [
                record.name,
                record.date,
                record.time,
                "Present"
            ].forEach(value => {

                const cell = row.insertCell();
                cell.textContent = value;

                if (value === "Present") {
                    cell.className = "status";
                }
            });
        });
    }

    document.getElementById("totalAttendance").textContent =
        attendanceRecords.length;
}

// Search attendance
document.getElementById("searchInput")
    .addEventListener("input", displayAttendance);

// Refresh
document.getElementById("refreshBtn")
    .addEventListener("click", () => {
        displayPeople();
        displayAttendance();
    });

// Download CSV
document.getElementById("downloadBtn")
    .addEventListener("click", () => {

        const rows = [
            ["Name", "Date", "Time", "Status"],
            ...attendanceRecords.map(record => [
                record.name,
                record.date,
                record.time,
                "Present"
            ])
        ];

        const csv = rows.map(row =>
            row.map(value =>
                '"' + String(value).replace(/"/g, '""') + '"'
            ).join(",")
        ).join("\n");

        const blob = new Blob(
            [csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "attendance.csv";

        link.click();

        URL.revokeObjectURL(url);
    });

// Initialize dashboard
displayPeople();
displayAttendance();

// Stop camera when leaving page
window.addEventListener("pagehide", () => {

    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
    }
});
