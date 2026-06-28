let timeLeft = 600;
let timer;

function startExam() {

    const name = document.getElementById("studentName").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    document.getElementById("studentForm").classList.add("hidden");
    document.getElementById("examSection").classList.remove("hidden");

    document.getElementById("welcome").innerText = `Welcome, ${name}`;

    timeLeft = 600;

    updateTimer();

    timer = setInterval(() => {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {
            clearInterval(timer);
            alert("Time is up!");
            submitExam();
        }

    }, 1000);
}

function updateTimer() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("timer").innerText =
        `Time Left: ${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function submitExam() {

    clearInterval(timer);

    let score = 0;

    const answers = document.querySelectorAll('input[type="radio"]:checked');

    answers.forEach(answer => {
        score += Number(answer.value);
    });

    const totalQuestions = 23;

    const percentage = ((score / totalQuestions) * 100).toFixed(2);

    let status = "";

    if (percentage >= 50) {
        status = "✅ PASS";
    } else {
        status = "❌ FAIL";
    }

    document.getElementById("examSection").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("result").innerHTML = `
        <h2>Exam Submitted Successfully!</h2>

        <p><strong>Name:</strong> ${document.getElementById("studentName").value}</p>

        <p><strong>Attempted Questions:</strong> ${answers.length}/${totalQuestions}</p>

        <p><strong>Score:</strong> ${score}/${totalQuestions}</p>

        <p><strong>Percentage:</strong> ${percentage}%</p>

        <h3>${status}</h3>

        <br>

        <button onclick="restartExam()">Restart Exam</button>
    `;
}

function restartExam() {
    location.reload();
}