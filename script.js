
"use strict";

// (a) Array of Objects

const enrollments = [
    {
        studentName: "Arun",
        rollNumber: "101",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Priya",
        rollNumber: "102",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Kumar",
        rollNumber: "103",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },
    {
        studentName: "Divya",
        rollNumber: "104",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "Ravi",
        rollNumber: "105",
        courseName: "Python",
        department: "IT",
        status: "Pending"
    },
    {
        studentName: "Sita",
        rollNumber: "106",
        courseName: "JavaScript",
        department: "ECE",
        status: "Enrolled"
    }
];

// HTML Elements

const departmentSelect =
    document.getElementById("department");

const courseSelect =
    document.getElementById("course");

const studentRecords =
    document.getElementById("studentRecords");

// (b) filter() method

function filterStudents() {

    const department = departmentSelect.value;

    return department === "All"
        ? enrollments
        : enrollments.filter(
            student => student.department === department
        );
}

// Display student records

function displayStudents() {

    const students = filterStudents();

    studentRecords.innerHTML = "";

    document.getElementById("emptyMessage").hidden =
        students.length !== 0;

    students.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.studentName,
            student.rollNumber,
            student.courseName,
            student.department,
            student.status
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);
        });

        studentRecords.appendChild(row);
    });

    displayCourseDetails(students);

    displayStatistics(students);
}

// (b) map() method

function displayCourseDetails(students) {

    const selectedCourse = courseSelect.value;

    const names = students
        .filter(student =>
            student.courseName === selectedCourse
        )
        .map(student => student.studentName);

    document.getElementById("courseStudents").textContent =
        selectedCourse + " Students: " +
        (names.length ? names.join(", ") : "No students found.");
}

// (b) reduce() method

function displayStatistics(students) {

    const result = students.reduce(
        (count, student) => {

            if (student.status === "Enrolled") {
                count.enrolled++;
            }

            if (student.status === "Pending") {
                count.pending++;
            }

            return count;

        },
        { enrolled: 0, pending: 0 }
    );

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("totalEnrolled").textContent =
        result.enrolled;

    document.getElementById("totalPending").textContent =
        result.pending;
}

// Event Listeners

departmentSelect.addEventListener(
    "change",
    displayStudents
);

courseSelect.addEventListener(
    "change",
    displayStudents
);

// Initial Display

displayStudents();
