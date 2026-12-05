const enrollments = [
    { studentName: "Arun", rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },
    { studentName: "Priya", rollNumber: "102", courseName: "React JS", department: "CSE", status: "Enrolled" },
    { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },
    { studentName: "Divya", rollNumber: "104", courseName: "Python", department: "IT", status: "Enrolled" },
    { studentName: "Ravi", rollNumber: "105", courseName: "Python", department: "IT", status: "Pending" },
    { studentName: "Sita", rollNumber: "106", courseName: "JavaScript", department: "ECE", status: "Enrolled" }
];

// Get HTML elements
const departmentSelect = document.getElementById("department");
const courseSelect = document.getElementById("course");

// Filter students by department
function filterStudents() {
    const department = departmentSelect.value;

    return department === "All"
        ? enrollments
        : enrollments.filter(s => s.department === department);
}

// Display student records
function displayStudents() {
    const students = filterStudents();
    const records = document.getElementById("studentRecords");

    if (students.length === 0) {
        records.innerHTML = "<p>No students found.</p>";
        return;
    }

    records.innerHTML = students.map(s => `
        <div class="student">
            <strong>${s.studentName}</strong><br>
            Roll Number: ${s.rollNumber}<br>
            Course: ${s.courseName}<br>
            Department: ${s.department}<br>
            Status: ${s.status}
        </div>
    `).join("");

    displayCourseDetails(students);
    displayStatistics(students);
}

// Display names using map()
function displayCourseDetails(students) {
    const selectedCourse = courseSelect.value;

    const names = students
        .filter(s => s.courseName === selectedCourse)
        .map(s => s.studentName);

    document.getElementById("courseStudents").innerText =
        selectedCourse + " Students: " +
        (names.length ? names.join(", ") : "No students found");
}

// Calculate statistics using reduce()
function displayStatistics(students) {
    const total = students.length;

    const counts = students.reduce((result, s) => {
        if (s.status === "Enrolled") {
            result.enrolled++;
        } else if (s.status === "Pending") {
            result.pending++;
        }
        return result;
    }, { enrolled: 0, pending: 0 });

    document.getElementById("totalStudents").innerText = total;
    document.getElementById("totalEnrolled").innerText = counts.enrolled;
    document.getElementById("totalPending").innerText = counts.pending;
}

// Event listeners
departmentSelect.addEventListener("change", displayStudents);
courseSelect.addEventListener("change", displayStudents);

// Initial display
displayStudents();
