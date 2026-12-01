const form = document.getElementById("attendanceForm");
const recordsTable = document.getElementById("recordsTable");
const formMessage = document.getElementById("formMessage");
const todayDate = new Date();
const dateLabel = todayDate.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
});

document.getElementById("todayDate").textContent = todayDate.toLocaleDateString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric"
});

let students = [];

function updateDashboard() {
    const total = students.length;
    const present = students.filter(function (student) {
        return student.status === "Present";
    }).length;
    const absent = total - present;
    const rate = total === 0 ? 0 : Math.round((present / total) * 100);

    document.getElementById("totalCount").textContent = total;
    document.getElementById("presentCount").textContent = present;
    document.getElementById("absentCount").textContent = absent;
    document.getElementById("attendanceRate").textContent = rate + "%";
    document.getElementById("reportRate").textContent = rate + "%";
    document.getElementById("reportPresent").textContent = present;
    document.getElementById("reportAbsent").textContent = absent;
    document.getElementById("reportTotal").textContent = total;
    document.getElementById("recordCount").textContent = total + (total === 1 ? " record" : " records");

    const progressBar = document.getElementById("progressBar");
    const progress = document.getElementById("attendanceProgress");
    progressBar.style.width = rate + "%";
    progress.setAttribute("aria-valuenow", rate);
}

function renderRecords() {
    recordsTable.innerHTML = "";

    if (students.length === 0) {
        recordsTable.innerHTML = '<tr class="empty-row"><td colspan="4">No attendance records yet. Add a student using the form above.</td></tr>';
        return;
    }

    students.forEach(function (student) {
        const row = document.createElement("tr");
        const nameCell = document.createElement("td");
        const numberCell = document.createElement("td");
        const dateCell = document.createElement("td");
        const statusCell = document.createElement("td");
        const badge = document.createElement("span");

        nameCell.textContent = student.name;
        numberCell.textContent = student.registerNumber;
        dateCell.textContent = dateLabel;
        badge.className = "status-badge " + student.status.toLowerCase();
        badge.textContent = student.status;
        statusCell.appendChild(badge);

        row.appendChild(nameCell);
        row.appendChild(numberCell);
        row.appendChild(dateCell);
        row.appendChild(statusCell);
        recordsTable.appendChild(row);
    });
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const registerNumber = document.getElementById("registerNumber").value.trim();
    const status = form.querySelector('input[name="attendance"]:checked').value;
    if (!name || !registerNumber) {
        formMessage.textContent = "Enter both a student name and register number.";
        return;
    }

    const alreadyRegistered = students.some(function (student) {
        return student.registerNumber.toLowerCase() === registerNumber.toLowerCase();
    });

    if (alreadyRegistered) {
        formMessage.textContent = "That register number has already been added.";
        return;
    }

    students.push({
        name: name,
        registerNumber: registerNumber,
        status: status
    });

    formMessage.textContent = "";
    form.reset();
    renderRecords();
    updateDashboard();
});

updateDashboard();