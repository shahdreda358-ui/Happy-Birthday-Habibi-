
const questions = [
    {
        question: "اول مسج كانت متى؟ ❤️",
        answers: [
            { text: "16/10/2024", correct: true },
            { text: "29/10/2024", correct: false }
        ]
    },

    {
        question: "بتحب مين أكتر؟ ❤️",
        answers: [
            { text: "انتي طبعا❤️", correct: true },
            { text: "😂 ميسي", correct: false }
        ]
    },

    {
        question: "مين بيحب التاني اكتر❤️",
        answers: [
            { text: "انا طبعا❤️", correct: true },
            { text: "انتي ❤️", correct: false }
        ]
    },

    {
        question: "لو زعلت منك شو رح تعمل؟",
        answers: [
            { text: "تصالحني ♥️", correct: true },
            { text: "ولا تتركنيي مع حالي🥲", correct: false }
        ]
    },

    {
        question: "شو اهم شي بينا؟",
        answers: [
            { text: "الحب والاهتمام♥️", correct: true },
            { text: "الزعل😂", correct: false }
        ]
    },

    {
        question: "رح تضل معيي طول العمر؟🥺",
        answers: [
            { text: "طبعًا للأبد ❤️", correct: true },
            { text: "مابعرف😂", correct: false }
        ]
    }
];

let currentQuestion = 0;
let answers = [];
let score = 0;

const questionElement = document.getElementById("question");
const questionNumber = document.getElementById("questionNumber");
const answersContainer = document.querySelector(".answers");
const questionCard = document.querySelector(".question-card");
const resultCard = document.getElementById("resultCard");
const resultIcon = document.getElementById("resultIcon");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const quizNextBtn = document.getElementById("quizNextBtn");
const quizPrevBtn = document.getElementById("quizPrevBtn");
const finalCard = document.getElementById("finalCard");
const scoreElement = document.getElementById("score");


// ردود الإجابات الصحيحة ❤️
const correctMessages = [
    ["برافو عليكك ❤️", "بحبكك يا روحي 🥰"],
    ["بحبكك يا روحي ❤️", "برافو عليكك 🥰"]
];


// ردود الإجابات الغلط 😭
const wrongMessages = [
    ["زعلتت منك 🥺", "حاولي تاني يا روحي"]
];


// اختيار رد عشوائي
function getRandomMessage(messages) {
    return messages[Math.floor(Math.random() * messages.length)];
}


// عرض السؤال
function showQuestion() {

    const current = questions[currentQuestion];

    questionElement.textContent = current.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    answersContainer.innerHTML = "";

    current.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.classList.add("answer");

        button.textContent = answer.text;

        // لو السؤال اتجاوب قبل كده
        if (answers[currentQuestion] !== undefined) {

            if (answers[currentQuestion].index === index) {
                button.classList.add("selected");
            }

        }

        button.addEventListener("click", function () {

            selectAnswer(answer.correct, index);

        });

        answersContainer.appendChild(button);

    });


    // زرار Previous
    quizPrevBtn.disabled = currentQuestion === 0;


    // زرار Next
    if (currentQuestion === questions.length - 1) {

        quizNextBtn.textContent = "Finish ❤️";

    } else {

        quizNextBtn.textContent = "Next ❤️";

    }

}


// اختيار الإجابة
function selectAnswer(correct, answerIndex) {

    answers[currentQuestion] = {
        index: answerIndex,
        correct: correct
    };

    calculateScore();

    // إخفاء السؤال
    questionCard.style.display = "none";

    // إظهار نتيجة الإجابة
    resultCard.style.display = "block";


    // الرد المميز للسؤال الأخير لو الإجابة صح
    if (currentQuestion === questions.length - 1 && correct) {

        resultIcon.textContent = "🥹";

        resultTitle.textContent = "الله يخليلي ياك ❤️";

        resultMessage.textContent = "بحبككك يا روحي 🥰❤️";

        return;
    }


    // باقي الأسئلة
    const messages = correct ? correctMessages : wrongMessages;

    const randomMessage = getRandomMessage(messages);


    if (correct) {

        resultIcon.textContent = "🥰";

    } else {

        resultIcon.textContent = "🥺";

    }

    resultTitle.textContent = randomMessage[0];

    resultMessage.textContent = randomMessage[1];

}


// حساب النتيجة
function calculateScore() {

    score = 0;

    answers.forEach(answer => {

        if (answer && answer.correct) {
            score++;
        }

    });

}


// زرار Next
quizNextBtn.addEventListener("click", function () {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        resultCard.style.display = "none";

        questionCard.style.display = "block";

        showQuestion();

    } else {

        resultCard.style.display = "none";

        questionCard.style.display = "none";

        showFinalResult();

    }

});


// زرار Previous
quizPrevBtn.addEventListener("click", function () {

    if (currentQuestion > 0) {

        currentQuestion--;

        resultCard.style.display = "none";

        finalCard.style.display = "none";

        questionCard.style.display = "block";

        showQuestion();

    }

});


// النتيجة النهائية
function showFinalResult() {

    calculateScore();

    finalCard.style.display = "block";

    scoreElement.textContent =
        `نتيجتك: ${score} / ${questions.length}`;

    const finalMessage =
        document.querySelector(".final-message");


    if (score === questions.length) {

        finalMessage.textContent =
            "برافووو عليككك! أنت كده كسبت قلبي للأبد 🥹❤️ بحبك يا روحي!";

    }

    else if (score >= questions.length / 2) {

        finalMessage.textContent =
            "مش وحش يا حبيبي 😂❤️ بس محتاج تركز معايا أكتر!";

    }

    else {

        finalMessage.textContent =
            "زعلت منككك 🥺💔 لازم تذاكرني من أول وجديد!";

    }

}


// تشغيل أول سؤال
showQuestion();
