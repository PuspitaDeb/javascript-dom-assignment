function calculateResult() {

    const bangla =
        Number(document.getElementById("bangla").value);

    const english =
        Number(document.getElementById("english").value);

    const math =
        Number(document.getElementById("math").value);

    const total =
        bangla + english + math;

    const average =
        total / 3;

    let grade;

    if (average >= 80) {
        grade = "A+";
    }
    else if (average >= 70) {
        grade = "A";
    }
    else if (average >= 60) {
        grade = "A-";
    }
    else if (average >= 50) {
        grade = "B";
    }
    else {
        grade = "F";
    }

    document.getElementById("output").innerHTML =
        `
        Total Marks: ${total} <br>
        Average Marks: ${average.toFixed(2)} <br>
        Grade: ${grade}
        `;
}