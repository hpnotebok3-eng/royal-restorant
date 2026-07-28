require("dotenv").config();

console.log(process.env.BOT_TOKEN);
console.log(process.env.CHAT_ID);

const express = require("express");
const cors = require("cors");
const TelegramBot = require("node-telegram-bot-api");

const app = express();

app.use(cors());
app.use(express.json());

const bot = new TelegramBot(process.env.BOT_TOKEN);

app.post("/send", async (req, res) => {
    try {
        const { text } = req.body;

        const result = await bot.sendMessage(process.env.CHAT_ID, text);

        console.log(result);

        res.json({ success: true });

    } catch (err) {

        console.log("XATO:", err.response?.body || err);

        res.status(500).json({ success: false });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server ishlayapti: http://localhost:${PORT}`);
});
