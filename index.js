import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors()); // Enable CORS for all origins
app.use(express.json()); // Parse JSON request bodies

// Configuration
const PORT = process.env.PORT || 3000;
const OFFICIAL_EMAIL = "mukul0827.be23@chitkara.edu.in";

// Initialize Gemini AI (if API key is available)
let genAI = null;
if (process.env.GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
}

// ========================================
// HELPER FUNCTIONS
// ========================================

/**
 * Calculate the first n Fibonacci numbers
 * @param {number} n - How many Fibonacci numbers to generate
 * @returns {number[]} Array of Fibonacci numbers
 */
function calculateFibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const result = [0, 1];
  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  return result.slice(0, n);
}

/**
 * Check if a number is prime
 * @param {number} num - Number to check
 * @returns {boolean} True if prime, false otherwise
 */
function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

/**
 * Filter prime numbers from an array
 * @param {number[]} arr - Array of numbers
 * @returns {number[]} Array containing only prime numbers
 */
function filterPrimes(arr) {
  return arr.filter(isPrime);
}

/**
 * Calculate GCD (Greatest Common Divisor) of two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} GCD of a and b
 */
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

/**
 * Calculate LCM (Least Common Multiple) of two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} LCM of a and b
 */
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

/**
 * Calculate HCF/GCD of an array of numbers
 * @param {number[]} arr - Array of numbers
 * @returns {number} HCF of all numbers
 */
function calculateHCF(arr) {
  return arr.reduce((acc, val) => gcd(acc, val));
}

/**
 * Calculate LCM of an array of numbers
 * @param {number[]} arr - Array of numbers
 * @returns {number} LCM of all numbers
 */
function calculateLCM(arr) {
  return arr.reduce((acc, val) => lcm(acc, val));
}

/**
 * Get a single-word answer from Gemini AI
 * @param {string} question - Question to ask
 * @returns {Promise<string>} Single-word answer
 */
async function getAIAnswer(question) {
  if (!genAI) {
    throw new Error("Gemini API key not configured. Please set GEMINI_API_KEY in .env file.");
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Enhanced prompt to ensure single-word response
    const prompt = `Answer the following question with ONLY ONE WORD. Do not provide explanations, just the single word answer:\n\nQuestion: ${question}\n\nAnswer (one word only):`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().trim();

    // Extract first word as safeguard
    const firstWord = text.split(/\s+/)[0].replace(/[^a-zA-Z0-9]/g, '');

    return firstWord;
  } catch (error) {
    throw new Error(`AI processing failed: ${error.message}`);
  }
}

// ========================================
// API ENDPOINTS
// ========================================

/**
 * GET /health
 * Health check endpoint
 */
app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL
  });
});

/**
 * POST /bfhl
 * Main endpoint supporting: fibonacci, prime, lcm, hcf, AI
 */
app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    // Validation 1: Check if body is empty
    if (!body || Object.keys(body).length === 0) {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: "Request body is empty. Please provide exactly one key: fibonacci, prime, lcm, hcf, or AI"
      });
    }

    // Validation 2: Check if body has exactly one key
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

    // Validation 3: Check if operation is valid
    const validOperations = ["fibonacci", "prime", "lcm", "hcf", "AI"];
    if (!validOperations.includes(operation)) {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: `Invalid operation: "${operation}". Allowed operations: ${validOperations.join(", ")}`
      });
    }

    // Process based on operation type
    let result;

    switch (operation) {
      // =====================
      // FIBONACCI
      // =====================
      case "fibonacci":
        // Validate: must be a positive integer
        if (!Number.isInteger(value) || value < 0) {
          return res.status(400).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "fibonacci value must be a positive integer"
          });
        }

        result = calculateFibonacci(value);
        break;

      // =====================
      // PRIME
      // =====================
      case "prime":
        // Validate: must be an array of integers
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

      // =====================
      // LCM
      // =====================
      case "lcm":
        // Validate: must be an array of at least 2 integers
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

      // =====================
      // HCF
      // =====================
      case "hcf":
        // Validate: must be an array of at least 2 integers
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

      // =====================
      // AI (Gemini)
      // =====================
      case "AI":
        // Validate: must be a non-empty string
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

    // Return success response
    res.status(200).json({
      is_success: true,
      official_email: OFFICIAL_EMAIL,
      data: result
    });

  } catch (error) {
    // Handle unexpected errors
    console.error("Unexpected error:", error);
    res.status(500).json({
      is_success: false,
      official_email: OFFICIAL_EMAIL,
      error: "An unexpected error occurred. Please try again."
    });
  }
});

// ========================================
// 404 HANDLER
// ========================================
app.use((req, res) => {
  res.status(404).json({
    is_success: false,
    official_email: OFFICIAL_EMAIL,
    error: "Endpoint not found. Available endpoints: GET /health, POST /bfhl"
  });
});

// ========================================
// START SERVER
// ========================================
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/health`);
  console.log(`🚀 BFHL API: http://localhost:${PORT}/bfhl`);

  if (!process.env.GEMINI_API_KEY) {
    console.log("⚠️  Warning: GEMINI_API_KEY not set. AI endpoint will not work.");
  }
});