
const express = require("express");
const { verifyKey } = require("discord-interactions");

const app = express();

app.post(
  "/interactions",
  express.raw({ type: "application/json" }),
  (req, res) => {
    const signature = req.get("X-Signature-Ed25519");
    const timestamp = req.get("X-Signature-Timestamp");

    const valid = verifyKey(
      req.body,
      signature,
      timestamp,
      process.env.DISCORD_PUBLIC_KEY
    );

    if (!valid) return res.sendStatus(401);

    const interaction = JSON.parse(req.body.toString());

    if (interaction.type === 1) {
      return res.json({ type: 1 });
    }

    if (interaction.type === 2) {
      return res.json({
        type: 4,
        data: {
          content: "Welcome to 7 Hills!"
        }
      });
    }

    return res.sendStatus(400);
  }
);

app.get("/", (req, res) => {
  res.send("7 Hills Bot Endpoint Online!");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("7 Hills Endpoint is running!");
});
