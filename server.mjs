import express from "express";
import nodemailer from "nodemailer";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config({ path: ".env.local" });

const app = express();
const port = Number(process.env.PORT || 3000);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);

app.use(express.urlencoded({ extended: false, limit: "20kb" }));
app.use(express.json({ limit: "20kb" }));

// Sert uniquement les fichiers nécessaires au portfolio
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (req, res) => {
  res.sendFile(path.join(__dirname, "style.css"));
});

app.get("/script.js", (req, res) => {
  res.sendFile(path.join(__dirname, "script.js"));
});

app.get("/data.json", (req, res) => {
  res.sendFile(path.join(__dirname, "data.json"));
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: "Trop de demandes. Réessayez plus tard."
});

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

app.post("/contact", contactLimiter, async (req, res) => {
  const { name, email, message, website } = req.body;

  // Protection honeypot contre les robots
  if (website) {
    return res.status(204).end();
  }

  if (!name || !email || !message) {
    return res.status(400).send("Tous les champs sont obligatoires.");
  }

  if (
    name.length > 100 ||
    email.length > 180 ||
    message.length > 5000
  ) {
    return res.status(400).send("Les données envoyées sont trop longues.");
  }

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!validEmail) {
    return res.status(400).send("Adresse e-mail invalide.");
  }

  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: process.env.MAIL_TO,
      replyTo: email,
      subject: `Nouveau contact portfolio : ${name}`,
      text: [
        `Nom : ${name}`,
        `E-mail : ${email}`,
        "",
        "Message :",
        message
      ].join("\n")
    });

    res.redirect("/?sent=1#contact");
  } catch (error) {
    console.error("Erreur d'envoi :", error);
    res.status(500).send("Impossible d'envoyer le message.");
  }
});

app.listen(port, () => {
  console.log(`Portfolio disponible sur http://localhost:${port}`);
});