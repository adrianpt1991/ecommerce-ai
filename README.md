# AI Developer Test – E-commerce Catalog (Angular)

## What this is
A tiny e-commerce product catalog with an **AI-style Smart Search** that understands natural phrases like:
- “running shoes under $100 with good reviews”
- “wireless headphones around 300 in electronics”
- “coffee above 4 stars under 25”

No external APIs; the NLP is a small rule-based parser (regex + token mapping) that extracts max price, minimum rating, category, and keywords, then **scores and sorts** the catalog.

## How to run
```bash
npm install
npm start  # http://localhost:4200
