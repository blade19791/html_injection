import escapeHtml from "escape-html";
import express from "express";
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(`
    <form method="POST" action="/secureProfile">
      <input name="username" placeholder="Username">
      <button>Save</button>
    </form>
  `);
});

app.post("/profile", (req, res) => {
  const username = req.body.username;

  res.send(`
    <h1>Welcome ${username}</h1>
  `);
});

app.post("/secureProfile", (req, res) => {
  const username = escapeHtml(req.body.username);

  res.send(`
    <h1>Welcome ${username}</h1>
  `);
});

app.listen(3000);
