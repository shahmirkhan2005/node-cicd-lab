const student = {
    id: 102,
    name: "Sara Ahmed",
    course: "Computer Science",
    semester: 6
};

// Function to return student information
function getStudentInfo(student) {
    return {
        id: student.id+1,
        name: student.name,
        course: student.course,
        semester: student.semester
    };
}

// Display student information
function displayStudent(student) {
    console.log("================================");
    console.log("     STUDENT MANAGEMENT SYSTEM");
    console.log("================================");

    const info = getStudentInfo(student);

    console.log("Student ID: " + info.id);
    console.log("Student Name: " + info.name);
    console.log("Course: " + info.course);
    console.log("Semester: " + info.semester);

    console.log("================================");
    console.log("Application executed successfully!");
}

// Execute application when run directly
if (require.main === module) {
    displayStudent(student);
}

// Export functions for testing
module.exports = {
    getStudentInfo,
    displayStudent
};