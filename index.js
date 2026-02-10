import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const OFFICIAL_EMAIL = "mukul0827.be23@chitkara.edu.in";

let genAI = null;
if (process.env.GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
}

function calculateFibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const result = [0, 1];
  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  return result.slice(0, n);
}

function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

function filterPrimes(arr) {
  return arr.filter(isPrime);
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

function calculateHCF(arr) {
  return arr.reduce((acc, val) => gcd(acc, val));
}

function calculateLCM(arr) {
  return arr.reduce((acc, val) => lcm(acc, val));
}

async function getAIAnswer(question) {
  if (!genAI) {
    throw new Error("Gemini API key not configured. Please set GEMINI_API_KEY in .env file.");
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const prompt = `Answer the following question with ONLY ONE WORD. Do not provide explanations, just the single word answer:\n\nQuestion: ${question}\n\nAnswer (one word only):`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().trim();
    const firstWord = text.split(/\s+/)[0].replace(/[^a-zA-Z0-9]/g, '');

    return firstWord;
  } catch (error) {
    throw new Error(`AI processing failed: ${error.message}`);
  }
}

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL
  });
});

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (!body || Object.keys(body).length === 0) {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: "Request body is empty. Please provide exactly one key: fibonacci, prime, lcm, hcf, or AI"
      });
    }

    const keys = Object.keys(body);
    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: `Request body must contain exactly one key. Found ${keys.length} keys: ${keys.join(", ")}`
      });
    }

    const operation = keys[0];
    const value = body[operation];

    const validOperations = ["fibonacci", "prime", "lcm", "hcf", "AI"];
    if (!validOperations.includes(operation)) {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: `Invalid operation: "${operation}". Allowed operations: ${validOperations.join(", ")}`
      });
    }

    let result;

    switch (operation) {
      case "fibonacci":
        if (!Number.isInteger(value) || value < 0) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "fibonacci value must be a positive integer"
          });
        }
        result = calculateFibonacci(value);
        break;

      case "prime":
        if (!Array.isArray(value)) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "prime value must be an array of integers"
          });
        }

        if (value.length === 0) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "prime array cannot be empty"
          });
        }

        if (!value.every(num => Number.isInteger(num))) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "prime array must contain only integers"
          });
        }

        result = filterPrimes(value);
        break;

      case "lcm":
        if (!Array.isArray(value)) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "lcm value must be an array of integers"
          });
        }

        if (value.length < 2) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "lcm array must contain at least 2 integers"
          });
        }

        if (!value.every(num => Number.isInteger(num))) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "lcm array must contain only integers"
          });
        }

        if (value.some(num => num === 0)) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "lcm array cannot contain zero"
          });
        }

        result = calculateLCM(value);
        break;

      case "hcf":
        if (!Array.isArray(value)) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "hcf value must be an array of integers"
          });
        }

        if (value.length < 2) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "hcf array must contain at least 2 integers"
          });
        }

        if (!value.every(num => Number.isInteger(num))) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "hcf array must contain only integers"
          });
        }

        result = calculateHCF(value);
        break;

      case "AI":
        if (typeof value !== "string" || value.trim().length === 0) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "AI value must be a non-empty string"
          });
        }

        try {
          result = await getAIAnswer(value);
        } catch (aiError) {
          return res.status(500).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: aiError.message
          });
        }
        break;
    }

    res.status(200).json({
      is_success: true,
      official_email: OFFICIAL_EMAIL,
      data: result
    });

  } catch (error) {
    console.error("Unexpected error:", error);
    res.status(500).json({
      is_success: false,
      official_email: OFFICIAL_EMAIL,
      error: "An unexpected error occurred. Please try again."
    });
  }
});

app.use((req, res) => {
  res.status(404).json({
    is_success: false,
    official_email: OFFICIAL_EMAIL,
    error: "Endpoint not found. Available endpoints: GET /health, POST /bfhl"
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/health`);
  console.log(`🚀 BFHL API: http://localhost:${PORT}/bfhl`);

  if (!process.env.GEMINI_API_KEY) {
    console.log("⚠️  Warning: GEMINI_API_KEY not set. AI endpoint will not work.");
  }
});