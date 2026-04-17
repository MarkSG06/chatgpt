const express = require("express")
const app = express()

app.get("/", (req, res) => {
    res.send("Servidor OK")
})

app.get("/session", async (req, res) => {
    try {
        const response = await fetch("https://api.openai.com/v1/realtime/sessions", {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + process.env.OPENAI_API_KEY,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                prompt: {
                    id: process.env.OPENAI_PROMPT_ID
                }
            })
        })

        const data = await response.json()
        res.json(data)
    } catch (e) {
        console.error(e)
        res.status(500).json({ error: "Error creando sesión" })
    }
})

app.post("/realtime", express.text({ type: "*/*" }), async (req, res) => {
    try {
        const response = await fetch("https://api.openai.com/v1/realtime?model=gpt-realtime-mini", {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + process.env.OPENAI_API_KEY,
                "Content-Type": "application/sdp"
            },
            body: req.body
        });

        const text = await response.text();
        res.send(text);

    } catch (err) {
        console.error(err);
        res.status(500).send("error realtime");
    }
});

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000")
})