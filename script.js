
const languages = {
    en: { name: "English", speech: "en-US" },
    kn: { name: "Kannada", speech: "kn-IN" },
    hi: { name: "Hindi", speech: "hi-IN" },
    te: { name: "Telugu", speech: "te-IN" },
    ta: { name: "Tamil", speech: "ta-IN" }
};

// Vocabulary in five languages
const vocabulary = {
    greetings: [
        { en: "Hello", kn: "ನಮಸ್ಕಾರ", hi: "नमस्ते", te: "నమస్కారం", ta: "வணக்கம்" },
        { en: "Thank you", kn: "ಧನ್ಯವಾದಗಳು", hi: "धन्यवाद", te: "ధన్యవాదాలు", ta: "நன்றி" },
        { en: "Good morning", kn: "ಶುಭೋದಯ", hi: "सुप्रभात", te: "శుభోదయం", ta: "காலை வணக்கம்" },
        { en: "Goodbye", kn: "ವಿದಾಯ", hi: "अलविदा", te: "వీడ్కోలు", ta: "பிரியாவிடை" },
        {en:"welcome everyone", kn: "ಎಲ್ಲರಿಗೂ ಸ್ವಾಗತ",hi:"आप सभी का स्वागत है",te: "అందరికీ స్వాగతం",ta: "அனைவருக்கும் வரவேற்பு"}
    ],

    education: [
        { en: "Book", kn: "ಪುಸ್ತಕ", hi: "किताब", te: "పుస్తకం", ta: "புத்தகம்" },
        { en: "School", kn: "ಶಾಲೆ", hi: "विद्यालय", te: "పాఠశాల", ta: "பள்ளி" },
        { en: "Teacher", kn: "ಶಿಕ್ಷಕ", hi: "शिक्षक", te: "ఉపాధ్యాయుడు", ta: "ஆசிரியர்" },
        { en: "Student", kn: "ವಿದ್ಯಾರ್ಥಿ", hi: "विद्यार्थी", te: "విద్యార్థి", ta: "மாணவர்" }
    ],

    daily: [
        { en: "Water", kn: "ನೀರು", hi: "पानी", te: "నీరు", ta: "தண்ணீர்" },
        { en: "Food", kn: "ಆಹಾರ", hi: "खाना", te: "ఆహారం", ta: "உணவு" },
        { en: "House", kn: "ಮನೆ", hi: "घर", te: "ఇల్లు", ta: "வீடு" },
        { en: "Friend", kn: "ಸ್ನೇಹಿತ", hi: "दोस्त", te: "స్నేహితుడు", ta: "நண்பர்" },
        {en: "star",kn:"ನಕ್ಷತ್ರ",hi:"तारा", te:"నక్షత్రం", ta: "நட்சத்திரம்"},
        {en: "dude",kn:"ಗೆಳೆಯ",hi:"दोस्त", te:"మిత్రమా", ta: "நண்பா"},
    ],

    nature: [
        { en: "Tree", kn: "ಮರ", hi: "पेड़", te: "చెట్టు", ta: "மரம்" },
        { en: "Sun", kn: "ಸೂರ್ಯ", hi: "सूरज", te: "సూర్యుడు", ta: "சூரியன்" },
        { en: "Moon", kn: "ಚಂದ್ರ", hi: "चाँद", te: "చంద్రుడు", ta: "நிலா" },
        { en: "Flower", kn: "ಹೂವು", hi: "फूल", te: "పువ్వు", ta: "மலர்" },
        { en: "Sunflower", kn: "ಸೂರ್ಯಕಾಂತಿ ಹೂವು", hi: "सूरजमुखी", te: "పొద్దుతిరుగుడు పువ్వు", ta: "சூரியகாந்தி" },
    ]

};

const languageNames = {
    en: "English",
    kn: "Kannada",
    hi: "Hindi",
    te: "Telugu",
    ta: "Tamil"
};

let selectedLanguage = "en";
let wordsLearned = 0;
let score = 0;
let questionIndex = 0;
let answered = false;
let currentQuestions = [];

const tips = [
    "Learn five new words every day.",
    "Listen to native speakers to improve pronunciation.",
    "Practise speaking for ten minutes daily.",
    "Read a short story in your target language.",
    "Use new vocabulary in your own sentences.",
    "Repeat difficult words aloud.",
    "Try having a short conversation every day."
];

// Change language
function changeLanguage() {
    selectedLanguage = document.getElementById("language").value;

    const welcome = {
        en: "Learn Languages with AI! 🚀",
        kn: "AI ಜೊತೆ ಭಾಷೆಗಳನ್ನು ಕಲಿಯಿರಿ! 🚀",
        hi: "AI के साथ भाषाएं सीखें! 🚀",
        te: "AI తో భాషలను నేర్చుకోండి! 🚀",
        ta: "AI உடன் மொழிகளைக் கற்றுக்கொள்ளுங்கள்! 🚀"
    };

    const subtitles = {
        en: "Speak confidently. Learn daily. Explore the world.",
        kn: "ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ಮಾತನಾಡಿ. ಪ್ರತಿದಿನ ಕಲಿಯಿರಿ.",
        hi: "आत्मविश्वास से बोलें और हर दिन सीखें।",
        te: "ఆత్మవిశ్వాసంతో మాట్లాడండి. ప్రతిరోజూ నేర్చుకోండి.",
        ta: "நம்பிக்கையுடன் பேசுங்கள். தினமும் கற்றுக்கொள்ளுங்கள்."
    };

    document.getElementById("welcome").innerText =
        welcome[selectedLanguage];

    document.getElementById("subtitle").innerText =
        subtitles[selectedLanguage];

    loadWords();
}

// Display vocabulary
function loadWords() {
    const category = document.getElementById("category").value;
    const list = document.getElementById("wordList");

    list.innerHTML = "";

    vocabulary[category].forEach((word) => {
        const card = document.createElement("div");
        card.className = "word-card";

        const title = document.createElement("h3");
        title.textContent = word.en;

        const meaning = document.createElement("p");
        meaning.textContent =
            languageNames[selectedLanguage] + ": " +
            word[selectedLanguage];

        const listen = document.createElement("button");
        listen.textContent = "🔊 Listen";
        listen.onclick = () => speakText(word[selectedLanguage]);

        const learned = document.createElement("button");
        learned.textContent = "✓ Learned";

        learned.onclick = () => {
            if (learned.disabled) return;

            wordsLearned++;
            document.getElementById("wordCount").innerText =
                wordsLearned;

            learned.textContent = "Completed";
            learned.disabled = true;
        };

        card.append(title, meaning, listen, learned);
        list.appendChild(card);
    });
}

// Text to speech
function speakText(text) {
    if (!("speechSynthesis" in window)) {
        alert("Text-to-speech is not supported in this browser.");
        return;
    }

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = languages[selectedLanguage].speech;
    utterance.rate = 0.85;

    speechSynthesis.speak(utterance);
}

function speakInput() {
    const text = document.getElementById("speechText").value.trim();

    if (!text) {
        alert("Please enter a word or sentence.");
        return;
    }

    speakText(text);
}

// Speech recognition
function startSpeaking() {
    const Recognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!Recognition) {
        alert("Speech recognition is not supported. Try Chrome.");
        return;
    }

    const recognition = new Recognition();

    recognition.lang = languages[selectedLanguage].speech;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    const result = document.getElementById("speechResult");

    result.innerText = "Listening... Please speak now.";

    recognition.onresult = function(event) {
        const spoken = event.results[0][0].transcript;

        result.innerText =
            "You said: " + spoken +
            "\n\nRecognition confidence: " +
            Math.round(event.results[0][0].confidence * 100) + "%";

        document.getElementById("speechText").value = spoken;
    };

    recognition.onerror = function() {
        result.innerText =
            "Speech could not be recognized. Please try again.";
    };

    recognition.start();
}

// Quiz questions
function createQuiz() {
    const allWords = Object.values(vocabulary).flat();

    currentQuestions = allWords.map(word => ({
        question: `What is "${word.en}" in ${languageNames[selectedLanguage]}?`,
        answer: word[selectedLanguage],
        choices: shuffle([
            word[selectedLanguage],
            ...shuffle(allWords
                .filter(item => item !== word)
                .map(item => item[selectedLanguage])
            ).slice(0, 3)
        ])
    }));

    currentQuestions = shuffle(currentQuestions).slice(0, 5);
    questionIndex = 0;
    score = 0;

    document.getElementById("quizScore").innerText = "0/5";
    showQuestion();
}

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function showQuestion() {
    answered = false;

    const question = currentQuestions[questionIndex];

    document.getElementById("question").innerText =
        `Question ${questionIndex + 1}/5: ${question.question}`;

    document.getElementById("quizResult").innerText = "";

    const options = document.getElementById("options");
    options.innerHTML = "";

    question.choices.forEach(choice => {
        const button = document.createElement("button");
        button.textContent = choice;

        button.onclick = () => checkAnswer(choice, button);

        options.appendChild(button);
    });
}

function checkAnswer(choice, selectedButton) {
    if (answered) return;

    answered = true;

    const question = currentQuestions[questionIndex];
    const buttons = document.querySelectorAll("#options button");

    buttons.forEach(button => {
        button.disabled = true;

        if (button.textContent === question.answer) {
            button.style.background = "#168653";
        }
    });

    if (choice === question.answer) {
        score++;
        document.getElementById("quizResult").innerText =
            "🎉 Correct answer! Well done!";
    } else {
        document.getElementById("quizResult").innerText =
            "❌ Correct answer: " + question.answer;
    }

    document.getElementById("quizScore").innerText =
        score + "/5";
}

function nextQuestion() {
    if (currentQuestions.length === 0) {
        createQuiz();
        return;
    }

    if (!answered) {
        alert("Please answer the current question first.");
        return;
    }

    questionIndex++;

    if (questionIndex >= currentQuestions.length) {
        document.getElementById("question").innerText =
            "🎉 Quiz completed! Your final score is " +
            score + "/5.";

        document.getElementById("options").innerHTML = "";

        document.getElementById("quizResult").innerText =
            score >= 4
                ? "Excellent work! Keep learning!"
                : "Good effort! Practise more and try again.";

        currentQuestions = [];
        return;
    }

    showQuestion();
}

// AI assistant - beginner demonstration
function sendMessage() {
    const input = document.getElementById("chatInput");
    const message = input.value.trim();

    if (!message) return;

    const chat = document.getElementById("chatMessages");

    const user = document.createElement("p");
    user.className = "user";
    user.textContent = message;

    chat.appendChild(user);

    const answer = getAIResponse(message);

    const bot = document.createElement("p");
    bot.className = "bot";
    bot.textContent = "🤖 " + answer;

    chat.appendChild(bot);

    input.value = "";
    chat.scrollTop = chat.scrollHeight;
}

function getAIResponse(message) {
    const text = message.toLowerCase();

    const allWords = Object.values(vocabulary).flat();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! Welcome to LanguageBuddy AI. What language would you like to practise?";
    }

    if (text.includes("thank")) {
        return "You're welcome! Keep practising your language skills.";
    }

    if (text.includes("practice") || text.includes("learn")) {
        return "Try learning five new words, listening to their pronunciation and taking the quiz every day.";
    }

    if (text.includes("quiz")) {
        return "Go to the Language Quiz section and click Next Question to start your quiz.";
    }

    if (text.includes("pronunciation") || text.includes("speak")) {
        return "Open Pronunciation Practice, enter a sentence and press Listen or Speak Now.";
    }

    const found = allWords.find(word =>
        text === word.en.toLowerCase() ||
        text === word[selectedLanguage].toLowerCase()
    );

    if (found) {
        return found.en + " means " +
            found[selectedLanguage] + " in " +
            languageNames[selectedLanguage] + ".";
    }

    return "I can help with vocabulary, greetings, pronunciation and learning tips. Try asking me about a word or language practice!";
}

// Daily tips
function newTip() {
    const random = Math.floor(Math.random() * tips.length);

    document.getElementById("dailyTip").innerText =
        "💡 " + tips[random];
}

// Enter key for chatbot
document.getElementById("chatInput").addEventListener(
    "keydown",
    function(event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    }
);

// Initialize application
loadWords();
createQuiz();
