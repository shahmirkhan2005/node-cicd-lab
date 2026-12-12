const test = require('node:test');
const assert = require('node:assert');

const { getStudentInfo, getGrade } = require('./app');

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

test('Grade should be A for marks 80 and above (boundary 80)', () => {
    assert.strictEqual(getGrade(80), 'A');
    assert.strictEqual(getGrade(92), 'A');
});

test('Grade should be B for marks 70 to 79 (boundary 79)', () => {
    assert.strictEqual(getGrade(79), 'B');
    assert.strictEqual(getGrade(74), 'B');
});

test('Grade should be C for marks 60 to 69', () => {
    assert.strictEqual(getGrade(65), 'C');
});

test('Grade should be D for marks 50 to 59', () => {
    assert.strictEqual(getGrade(55), 'D');
});

test('Grade should be F for marks below 50', () => {
    assert.strictEqual(getGrade(49), 'F');
    assert.strictEqual(getGrade(25), 'F');
});