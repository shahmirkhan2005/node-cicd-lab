const test = require('node:test');
const assert = require('node:assert');

const { getStudentInfo } = require('./app');

// Test Case 1: Verify student ID
test('Student ID should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    const result = getStudentInfo(student);
    assert.strictEqual(result.id, 102);
});

// Test Case 2: Verify student name
test('Student name should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    const result = getStudentInfo(student);
    assert.strictEqual(result.name, 'Sara Khan');
});

// Test Case 3: Verify student course
test('Student course should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    const result = getStudentInfo(student);
    assert.strictEqual(result.course, 'Computer Science');
});

// Test Case 4: Verify student semester
test('Student semester should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    const result = getStudentInfo(student);
    assert.strictEqual(result.semester, 6);
});