import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("./"));

app.post("/order", async (req, res) => {
    const { name, phone, message, cart } = req.body;

    let text = `🍽️ Royal Restaurant

👤 Ism: ${name}
📞 Telefon: ${phone}

🛒 Buyurtma:
`;

    cart.forEach((item, i) => {
        text += `${i + 1}. ${item.food} - ${item.price}\n`;
    });

    text += `\n📝 Izoh:\n${message}`;

    await fetch(
        `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                chat_id: process.env.CHAT_ID,
                text: text
            })
        }
    );

    res.json({ success: true });
});

app.listen(3000, () => {
    console.log("Server ishlayapti...");
});