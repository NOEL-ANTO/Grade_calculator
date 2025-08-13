
let subject1 = prompt("Enter marks for Subject 1:");
let subject2 = prompt("Enter marks for Subject 2:");
let subject3 = prompt("Enter marks for Subject 3:");
let subject4 = prompt("Enter marks for Subject 4:");
let subject5 = prompt("Enter marks for Subject 5:");

let total = parseInt(subject1) + parseInt(subject2) + parseInt(subject3) + parseInt(subject4) + parseInt(subject5);
let percentage = (total / 500) * 100;
let average = total / 5;

let grade;
if (average >= 90) {
    grade = "A+";
} else if (average >= 80) {
    grade = "A";
} else if (average >= 70) {
    grade = "B";
} else if (average >= 60) {
    grade = "C";
} else if (average >= 50) {
    grade = "D";
} else {
    grade = "F";
}

alert(
    "Total Marks: " + total +
    "\nAverage Marks: " + average + " %" +
    "\nGrade: " + grade
);
