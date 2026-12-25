const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/chat", async (req, res) => {
    try {
        const response = await fetch(
            "https://api.sarvam.ai/v2/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "api-subscription-key": process.env.SARVAM_API_KEY
                },
                body: JSON.stringify({
                    model: "sarvam-105b-conversations",
                    messages: [
                        {
                            role: "user",
                            content: req.body.message
                        }
                    ],
                    max_tokens: 200
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(data);
        }

        res.json({
            reply: data.choices[0].message.content
        });

    } catch (error) {
        res.status(500).json({
            error: "Something went wrong"
        });
    }
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Aarogya Voice server running!");
});