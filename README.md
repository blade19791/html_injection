# HTML Injection Lab 🧪

Welcome to the **HTML Injection Lab**! This project is a simple, lightweight Node.js/Express environment designed to help you understand, test, and learn about **HTML Injection** (and by extension, Cross-Site Scripting or XSS).

HTML Injection is a vulnerability that occurs when an application includes untrusted user input directly in its HTML response without proper sanitization or escaping. This allows an attacker to inject malicious HTML tags, modify page structure, perform phishing attacks, or execute scripts in the context of the victim's browser.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation

1. Install the project dependencies:
   ```bash
   npm install
   ```

2. Start the development server (runs with `nodemon` for auto-reloading):
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:3000`.

---

## 🔍 Understanding the Lab Code

The core logic is located in [server.js](file:///home/blade/Desktop/html-injection-lab/server.js). Let's look at how the endpoints differ:

### ⚠️ The Vulnerable Endpoint (`/profile`)
This route takes the user input `username` directly from `req.body` and inserts it into a template string without any processing:
```javascript
app.post("/profile", (req, res) => {
  const username = req.body.username;
  res.send(`<h1>Welcome ${username}</h1>`); // ❌ VULNERABLE
});
```

### ✅ The Secure Endpoint (`/secureProfile`)
This route uses the `escape-html` library to convert special characters (like `<`, `>`, `&`, `"`, `'`) into their corresponding HTML entities, rendering them harmless:
```javascript
import escapeHtml from "escape-html";

app.post("/secureProfile", (req, res) => {
  const username = escapeHtml(req.body.username); // 🔒 SECURED
  res.send(`<h1>Welcome ${username}</h1>`);
});
```

---

## 🧪 Exercises & Payloads to Try

You can test these payloads by submitting them in the username input field (you can change the form action or use a tool like Postman, curl, or simply edit the homepage form to submit to `/profile` instead of `/secureProfile`).

### 1. Basic HTML Injection (Visual Modification)
Try entering a simple tag to verify that the browser parses it as HTML:
* **Payload:** `<u>Underlined Name</u>` or `<s>Strikethrough</s>`
* **Vulnerable output:** The name will appear underlined or crossed out.
* **Secure output:** The response will literally display `<u>Underlined Name</u>` on the page because the `<` and `>` characters are escaped to `&lt;` and `&gt;`.

### 2. Styling / CSS Injection
Inject a tag with inline styles to manipulate the appearance of the page:
* **Payload:** `<span style="color: red; font-size: 50px; font-weight: bold;">Hacked!</span>`
* **Vulnerable output:** The text style changes dramatically.

### 3. Phishing / Redirection Injection
Inject an anchor tag that looks like a legitimate link but points to an external site:
* **Payload:** `Guest</h1><p>Please update your credentials <a href="https://example.com" style="color: blue; text-decoration: underline;">here</a> to continue.</p><h1>`
* **Vulnerable output:** The layout is broken and redirects the user to a fake page.

### 4. Cross-Site Scripting (XSS) via HTML Injection
HTML injection often leads to XSS if an attacker can inject tags that execute Javascript:
* **Payload:** `<img src="invalid-image" onerror="alert('XSS Script Executed!')">`
* **Vulnerable output:** The browser attempts to load the invalid image, fails, fires the `onerror` event, and executes the Javascript alert.

---

## 🛠️ How to Experiment

To switch between the vulnerable page and the secure page, you can modify the homepage form in [server.js](file:///home/blade/Desktop/html-injection-lab/server.js#L9):

* To test the **vulnerable** version, update line 9 to:
  ```html
  <form method="POST" action="/profile">
  ```
* To test the **secure** version, update line 9 to:
  ```html
  <form method="POST" action="/secureProfile">
  ```

---

## 🏷️ Semantic Git Commit Messages

To keep the repository history clean and readable, this project uses **Conventional Commits** (Semantic Commit Messages). When making changes, format your commit messages as follows:

```text
<type>(<scope>): <description>
```

### Common Types:
* **`feat`**: A new feature (e.g., adding a new vulnerability scenario).
* **`fix`**: A bug fix (e.g., correcting an endpoint response or styling error).
* **`docs`**: Documentation changes only (e.g., updating this README).
* **`style`**: Changes that do not affect the meaning of the code (white-space, formatting, etc.).
* **`refactor`**: A code change that neither fixes a bug nor adds a feature.
* **`chore`**: Changes to the build process, dependencies, or tool configurations (e.g., adding `.gitignore`).

### Examples:
* `feat(server): add database connection endpoint`
* `docs(readme): add phishing payload exercise`
* `chore(git): add node_modules to .gitignore`

Happy learning, and always remember to sanitize user inputs in production! 🔒
