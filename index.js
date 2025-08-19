import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs");
});


app.post("/", async (req, res) => {
  try {
    const name = req.body.name;
    const result = await axios.get(
      `https://v2.jokeapi.dev/joke/Any?contains=${name}`
    );
    let joke;
    if (result.data.type === "single") {
      joke = result.data.joke;
    } else {
      joke = result.data.setup + " " +  result.data.delivery;
    }
    res.render("index.ejs", { joke: joke, error: null, username: name });
  } catch (error) {
    res.render("index.ejs", {joke: null,  error: "No jokes were found" });
  }
});

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
