 const checkAnswer = (userAnswer, correctAnswer) =>
        userAnswer.toLowerCase() === correctAnswer.toLowerCase()
        ? "✅ Correct Answer!"
        : "❌ Wrong Answer!";

    const checkQuiz = () => {
        let userAnswer = document.getElementById("answer").value;
        let result = checkAnswer(userAnswer, "Islamabad");

        document.getElementById("result").innerHTML = result;
    };