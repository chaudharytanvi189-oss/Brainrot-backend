const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// 🔥 MOVE DICTIONARY OUTSIDE ROUTE
const dictionary = {

    hello: ["yo", "hey bestie"],
    friend: ["bestie", "homie"],
    good: ["slay", "fire"],
    tired: ["dead 💀", "exhausted fr"],   // ✅ comma added

    cool: ["lit", "fire 🔥", "slay"],
    awesome: ["lit", "fire 🔥", "slay"],
    great: ["lit", "fire 🔥", "slay"],
    fun: ["lit", "fire 🔥", "slay"],
    amazing: ["lit", "fire 🔥", "slay"],

    relaxed: ["chill", "easy fr"],
    calm: ["chill", "easy fr"],
    easygoing: ["chill", "easy fr"],
    hangout: ["hang out"],

    okay: ["bet"],
    agreed: ["bet"],
    sure: ["bet"],

    stylish: ["drip", "fire 🔥", "lit"],
    fashionable: ["drip", "fire 🔥", "lit"],
    luxurious: ["boujee"],
    fancy: ["boujee"],

    succeed: ["slay"],
    win: ["W", "slay"],
    perform: ["slay"],

    showoff: ["flex"],
    boast: ["flex"],

    throw: ["yeet"],

    verygood: ["bussin'", "fire", "slay"],
    delicious: ["bussin'"],

    suspicious: ["sus"],
    gossip: ["tea"],
    info: ["tea"],

    shocked: ["shook"],
    surprised: ["shook"],

    transformation: ["glow-up"],
    unique: ["hits different"],
    highquality: ["dank"],

    jewelry: ["bling"],
    impressive: ["dope"],
    car: ["whip"],
    money: ["stack"],
    work: ["hustle"],
    job: ["hustle"],
    insult: ["throw shade"],
    leave: ["bounce"],
    depart: ["bounce"],
    friends: ["squad"],

    lover: ["bae"],
    partner: ["bae"],
    ignore: ["ghosting"],
    deceive: ["catfishing"]
};

app.get("/", (req, res) => {
    res.send("Brainrot backend is running 🚀");
});

app.post("/translate", (req, res) => {

    const input = req.body.text.toLowerCase();
    const words = input.split(" ");
    let result = [];

    for (let word of words) {

        if (dictionary[word]) {
            const variations = dictionary[word];
            const random = variations[Math.floor(Math.random() * variations.length)];
            result.push(random);
        } else {
            result.push(word);
        }

    }

    res.json({
        translated: result.join(" ")
    });

});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});