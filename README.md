

# 🤖 AI Email Reply Assistant

An **AI-powered smart email assistant** that automatically generates **professional email replies** directly inside email platforms.
The system uses **AI text generation** to analyze email content and suggest contextual responses.

This project includes:

* **Spring Boot Backend (AI API)**
* **React Frontend**
* **Chrome Extension for Gmail integration**

---

# 🧠 Features

* ✉️ Generate AI-powered email replies
* ⚡ One-click reply suggestions inside Gmail
* 🧩 Chrome extension integration
* 🌐 REST API based architecture
* 🎯 Context-aware professional responses
* 🖥️ Web interface for testing replies

---

# 🏗 System Architecture

```text
User
  │
  ▼
Chrome Extension (Gmail)
  │
  ▼
React Frontend
  │
  ▼
Spring Boot Backend
  │
  ▼
AI Text Generation API
```

---

# 🧰 Tech Stack

### Backend

* Java
* Spring Boot
* REST APIs
* Maven

### Frontend

* React.js
* JavaScript
* CSS

### Browser Extension

* Chrome Extension API
* Content Scripts
* Manifest V3

### AI

* AI Text Generation API (LLM)

---

# 📂 Project Structure

```text
AI_email_reply
│
├── EmailWriter                # Spring Boot Backend
│
├── EmailWriterFrontend       # React Frontend
│
├── emailWriter Extension     # Chrome Extension
│   ├── manifest.json
│   ├── content.js
│   └── content.css
│
└── README.md
```

---

# ⚙️ How It Works

1️⃣ User opens Gmail
2️⃣ Chrome extension detects email content
3️⃣ Email text is sent to backend API
4️⃣ AI model generates reply suggestion
5️⃣ Reply appears in Gmail compose box

---

# 🚀 Running the Project

## 1️⃣ Clone the repository

```bash
git clone https://github.com/prabhatyadav105f/AI_email_reply.git
```

---

# ▶️ Run Backend (Spring Boot)

Navigate to backend folder:

```bash
cd EmailWriter
```

Run the application:

```bash
mvn spring-boot:run
```

Backend will start on:

```
http://localhost:8080
```

---

# ▶️ Run Frontend (React)

Navigate to frontend folder:

```bash
cd EmailWriterFrontend
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
npm start
```

Frontend will run on:

```
http://localhost:3000
```

---

# ▶️ Install Chrome Extension

1️⃣ Open Chrome

Go to:

```
chrome://extensions
```

2️⃣ Enable **Developer Mode**

3️⃣ Click **Load Unpacked**

4️⃣ Select the folder:

```
emailWriter Extension
```

Now the extension will appear in Gmail.

---

# 📬 Example API

Generate email reply

```
POST /generate-email
```

Example Request

```json
{
  "emailContent": "Hi, can we schedule a meeting tomorrow to discuss the project?"
}
```

Example Response

```json
{
  "reply": "Thank you for reaching out. Yes, we can schedule a meeting tomorrow to discuss the project. Please let me know your preferred time."
}
```

---

# 🔮 Future Improvements

* Gmail OAuth authentication
* Multiple tone options (formal / casual)
* Reply customization
* AI email summarization
* Support for Outlook and other email platforms
* Docker deployment

---

# 👨‍💻 Author

**Prabhat Yadav**
Information Technology Student

GitHub
[https://github.com/prabhatyadav105f](https://github.com/prabhatyadav105f)

---

# ⭐ Support

If you found this project useful, please consider giving it a star ⭐ on GitHub**.

---

These make the repo look **much more impressive in interviews.**
