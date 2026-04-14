const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.post("/ai", (req, res) => {
    const msg = req.body.text.toLowerCase();

    let reply = "Я думаю над этим 🤔";

    // 🧮 математика
    const match = msg.match(/(\d+)([\+\-\*\/])(\d+)/);
    if (match) {
        const a = parseInt(match[1]);
        const op = match[2];
        const b = parseInt(match[3]);

        if (op === "+") reply = (a + b).toString();
        if (op === "-") reply = (a - b).toString();
        if (op === "*") reply = (a * b).toString();
        if (op === "/") reply = (a / b).toString();
    }

    // 💬 обычные ответы
    else if (msg.includes("привет")) reply = "Привет 😊";
    else if (msg.includes("как дела")) reply = "У меня всё хорошо 😄 а у тебя?";
    else if (msg.includes("кто ты")) reply = "Я ИИ помощник 🤖";
    else if (msg.includes("что делать")) reply = "Давай поиграем или поговорим 😄";

    // 🤖 универсальный ответ (на всё остальное)
    else {
        const answers = [
            "Интересный вопрос 🤔",
            "Расскажи подробнее 😊",
            "Я подумаю над этим",
            "Почему ты так думаешь?",
            "Хм... любопытно"
        ];
        reply = answers[Math.floor(Math.random() * answers.length)];
    }

    res.json({ reply: reply });
});

app.listen(3000, () => {
    console.log("AI server started");
});
