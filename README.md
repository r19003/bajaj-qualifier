# Bajaj Finserv Health API

REST API service for Bajaj Finserv Health Qualifier 1.

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy environment file:
   ```bash
   cp .env.example .env
   ```
4. Add your Gemini API key to `.env`

## Running Locally

```bash
npm start
```

Server runs on `http://localhost:3000` by default.

## API Endpoints

### GET /health

Health check endpoint.

```bash
curl http://localhost:3000/health
```

### POST /bfhl

Main processing endpoint. Send exactly one of:

**Fibonacci**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'
```

**Prime**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [2, 4, 7, 9, 11]}'
```

**LCM**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [12, 18, 24]}'
```

**HCF**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [24, 36, 60]}'
```

**AI**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital of France?"}'
```

## Testing

```bash
npm test
```

## Deployment

Deployed on Render: `<YOUR_DEPLOYED_URL>`
