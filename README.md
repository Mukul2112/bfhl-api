# BFHL REST API

A complete, production-ready Node.js REST API for the Chitkara University Qualifier. Built with Express, featuring robust validation, comprehensive error handling, and AI integration via Google Gemini.

## ✨ Features

- ✅ **Health Check Endpoint** - Simple status check
- 🔢 **Fibonacci Generator** - Calculate first n Fibonacci numbers
- 🔍 **Prime Number Filter** - Extract prime numbers from an array
- 📊 **LCM Calculator** - Find Least Common Multiple of numbers
- 📐 **HCF/GCD Calculator** - Find Highest Common Factor
- 🤖 **AI Integration** - Single-word answers via Google Gemini
- 🛡️ **Robust Validation** - Comprehensive input validation
- 🔐 **Error Handling** - Graceful error responses with clear messages
- 🚀 **Production Ready** - Optimized for Vercel deployment

## 🛠️ Technology Stack

- **Runtime**: Node.js (≥18.0.0)
- **Framework**: Express.js
- **AI**: Google Generative AI (Gemini)
- **Environment**: dotenv
- **CORS**: Enabled for all origins

## 📦 Installation

### 1. Clone or Download the Project

```bash
cd bfhl-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```env
PORT=3000
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

> **Getting a Gemini API Key:**
> 1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
> 2. Sign in with your Google account
> 3. Click "Create API Key"
> 4. Copy the key and paste it in your `.env` file

### 4. Start the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

## 📖 API Documentation

### Base URL

```
http://localhost:3000
```

---

### 1️⃣ GET /health

Health check endpoint to verify the API is running.

**Request:**
```bash
curl http://localhost:3000/health
```

**Response (200 OK):**
```json
{
  "is_success": true,
  "official_email": "mukul0827.be23@chitkara.edu.in"
}
```

---

### 2️⃣ POST /bfhl

Main endpoint supporting five operations: fibonacci, prime, lcm, hcf, and AI.

**Important Rules:**
- Request body must contain **exactly one key**
- Allowed keys: `fibonacci`, `prime`, `lcm`, `hcf`, `AI`
- Each operation has specific validation requirements

---

#### 🔢 Fibonacci

Generate the first n Fibonacci numbers.

**Request:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'
```

**Response (200 OK):**
```json
{
  "is_success": true,
  "official_email": "mukul0827.be23@chitkara.edu.in",
  "data": [0, 1, 1, 2, 3, 5, 8]
}
```

**Validation:**
- Value must be a positive integer (≥0)

---

#### 🔍 Prime

Filter prime numbers from an array.

**Request:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [2, 4, 7, 9, 11, 15, 17]}'
```

**Response (200 OK):**
```json
{
  "is_success": true,
  "official_email": "mukul0827.be23@chitkara.edu.in",
  "data": [2, 7, 11, 17]
}
```

**Validation:**
- Value must be a non-empty array of integers

---

#### 📊 LCM (Least Common Multiple)

Calculate the LCM of multiple numbers.

**Request:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [4, 6, 8]}'
```

**Response (200 OK):**
```json
{
  "is_success": true,
  "official_email": "mukul0827.be23@chitkara.edu.in",
  "data": 24
}
```

**Validation:**
- Value must be an array of at least 2 integers
- Array cannot contain zero

---

#### 📐 HCF (Highest Common Factor / GCD)

Calculate the HCF/GCD of multiple numbers.

**Request:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [12, 18, 24]}'
```

**Response (200 OK):**
```json
{
  "is_success": true,
  "official_email": "mukul0827.be23@chitkara.edu.in",
  "data": 6
}
```

**Validation:**
- Value must be an array of at least 2 integers

---

#### 🤖 AI (Google Gemini)

Get a single-word answer to a question using Google Gemini AI.

**Request:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital city of Maharashtra?"}'
```

**Response (200 OK):**
```json
{
  "is_success": true,
  "official_email": "mukul0827.be23@chitkara.edu.in",
  "data": "Mumbai"
}
```

**Validation:**
- Value must be a non-empty string
- Requires `GEMINI_API_KEY` environment variable

---

### ❌ Error Responses

All errors follow this format:

```json
{
  "is_success": false,
  "official_email": "mukul0827.be23@chitkara.edu.in",
  "error": "Clear error message describing the issue"
}
```

**Common Error Scenarios:**

**Empty Body (400):**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{}'
```
```json
{
  "is_success": false,
  "official_email": "mukul0827.be23@chitkara.edu.in",
  "error": "Request body is empty. Please provide exactly one key: fibonacci, prime, lcm, hcf, or AI"
}
```

**Multiple Keys (400):**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 5, "prime": [2, 3]}'
```
```json
{
  "is_success": false,
  "official_email": "mukul0827.be23@chitkara.edu.in",
  "error": "Request body must contain exactly one key. Found 2 keys: fibonacci, prime"
}
```

**Invalid Operation (400):**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"invalid": 123}'
```
```json
{
  "is_success": false,
  "official_email": "mukul0827.be23@chitkara.edu.in",
  "error": "Invalid operation: \"invalid\". Allowed operations: fibonacci, prime, lcm, hcf, AI"
}
```

**Wrong Type (400):**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": "not a number"}'
```
```json
{
  "is_success": false,
  "official_email": "mukul0827.be23@chitkara.edu.in",
  "error": "fibonacci value must be a positive integer"
}
```

**AI Without API Key (500):**
```json
{
  "is_success": false,
  "official_email": "mukul0827.be23@chitkara.edu.in",
  "error": "Gemini API key not configured. Please set GEMINI_API_KEY in .env file."
}
```

---

## 🚀 Deployment

### Deploy to Vercel

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Set Environment Variables** in Vercel Dashboard:
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add `GEMINI_API_KEY` with your API key
   - Add `PORT` (optional, Vercel handles this automatically)

5. **Production Deployment**:
   ```bash
   vercel --prod
   ```

### Deploy to Render

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add Environment Variable:
   - Key: `GEMINI_API_KEY`
   - Value: Your Gemini API key
5. Deploy!

---

## 🧪 Testing

Test all endpoints using the examples provided above. Here's a quick test suite:

```bash
# Test health check
curl http://localhost:3000/health

# Test fibonacci
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"fibonacci": 7}'

# Test prime
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"prime": [2, 4, 7, 9, 11]}'

# Test lcm
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"lcm": [4, 6, 8]}'

# Test hcf
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"hcf": [12, 18, 24]}'

# Test AI (requires API key)
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"AI": "What is the capital city of Maharashtra?"}'

# Test error: empty body
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{}'

# Test error: multiple keys
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"fibonacci": 5, "prime": [2, 3]}'
```

---

## 📁 Project Structure

```
bfhl-api/
├── index.js              # Main application file
├── package.json          # Project dependencies & scripts
├── .env                  # Environment variables (create from .env.example)
├── .env.example          # Environment variables template
├── .gitignore            # Git ignore rules
├── vercel.json           # Vercel deployment configuration
└── README.md             # This file
```

---

## 🔧 Development

### Code Structure

The `index.js` file is organized as follows:

1. **Imports & Configuration** - Dependencies and environment setup
2. **Helper Functions** - Pure functions for mathematical operations
3. **API Endpoints** - Route handlers for /health and /bfhl
4. **Error Handling** - 404 handler and error middleware
5. **Server Initialization** - Express server startup

### Adding New Operations

To add a new operation to the `/bfhl` endpoint:

1. Add the operation name to `validOperations` array
2. Add a new case in the switch statement
3. Implement validation logic
4. Create a helper function for the operation
5. Update documentation

---

## 📝 Notes

- The API uses ES Modules (`"type": "module"` in package.json)
- CORS is enabled for all origins (adjust for production if needed)
- All responses include the official email: `mukul0827.be23@chitkara.edu.in`
- The AI endpoint requires a valid Gemini API key
- Mathematical operations are optimized for performance
- Comprehensive input validation prevents crashes from bad data

---

## 👨‍💻 Author

**Mukul Singla**  
Email: mukul0827.be23@chitkara.edu.in

---

## 📄 License

MIT License - feel free to use this project for learning and development.

---

## 🆘 Troubleshooting

**Issue: "Cannot find package '@google/generative-ai'"**
- Solution: Run `npm install` to install all dependencies

**Issue: "AI endpoint not working"**
- Solution: Ensure `GEMINI_API_KEY` is set in your `.env` file

**Issue: "Port already in use"**
- Solution: Change the `PORT` in your `.env` file or stop the process using port 3000

**Issue: "Module not found" errors**
- Solution: Ensure `"type": "module"` is in package.json and you're using Node.js ≥18

---

**Happy Coding! 🚀**
