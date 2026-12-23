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
    contentSecurityPolicy: false,
  })
);

app.use(express.urlencoded({ extended: false, limit: "20kb" }));
app.use(express.json({ limit: "20kb" }));

// Servir les fichiers du portfolio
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

// Limitation anti-spam
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: "Trop de demandes. Réessayez plus tard.",
});

// Configuration Gmail
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Envoi d'un SMS avec le téléphone Android et sa carte SIM
async function sendSmsNotification({ name, email, message }) {
  const apiKey = process.env.TEXTBEE_API_KEY?.trim();
  const recipient = process.env.TEXTBEE_RECIPIENT?.trim();
  const baseUrl = (
    process.env.TEXTBEE_BASE_URL ||
    "https://api.textbee.dev/api/v1"
  ).replace(/\/$/, "");

  if (!apiKey || !recipient) {
    console.warn(
      "Textbee non configuré : TEXTBEE_API_KEY ou TEXTBEE_RECIPIENT manquant."
    );
    return;
  }

  const smsText = [
    "Nouveau message depuis le portfolio",
    "",
    `Nom : ${name}`,
    `E-mail : ${email}`,
    "",
    "Message :",
    message.slice(0, 700),
  ].join("\n");

  console.log("Préparation de l'envoi SMS textbee...");
  console.log("Destinataire SMS :", recipient);
  console.log("Clé textbee présente :", Boolean(apiKey));

  const response = await fetch(`${baseUrl}/gateway/send-sms`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify({
      recipients: [recipient],
      message: smsText,
    }),
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      result?.message ||
        result?.error ||
        `Erreur textbee HTTP ${response.status}`
    );
  }

  console.log(
    "SMS textbee accepté.",
    result?.data?.smsBatchId || result?.data?.message || ""
  );

  return result;
}

// Formulaire de contact
app.post("/contact", contactLimiter, async (req, res) => {
  const { name, email, message, website } = req.body;

  // Honeypot anti-robots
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
    // 1. Envoyer l'e-mail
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
        message,
      ].join("\n"),
    });

    console.log("E-mail envoyé avec succès.");

    // 2. Envoyer le SMS
    try {
      await sendSmsNotification({
        name,
        email,
        message,
      });
    } catch (smsError) {
      // L'e-mail reste envoyé même si le SMS échoue
      console.error("SMS textbee non envoyé :", smsError.message);
    }

    // 3. Retourner vers le portfolio
    return res.redirect("/?sent=1#contact");
  } catch (error) {
    console.error("Erreur d'envoi de l'e-mail :", error);
    return res.status(500).send("Impossible d'envoyer le message.");
  }
});

app.listen(port, () => {
  console.log(`Portfolio disponible sur http://localhost:${port}`);
  console.log(
    "Textbee configuré :",
    Boolean(
      process.env.TEXTBEE_API_KEY &&
        process.env.TEXTBEE_RECIPIENT
    )
  );
});