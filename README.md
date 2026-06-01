# Lead Pipeline

An automated lead generation tool that scrapes local businesses from Google Maps, generates an AI-powered sales summary for each lead, and delivers everything into a clean Google Sheet, ready for outreach.

---

## What It Does

Type in a city and business type, and the pipeline will:

1. Pull real business listings from Google Maps
2. Run each lead through Claude AI to generate a concise sales-ready summary
3. Write everything to a Google Sheet with name, rating, reviews, address, phone, website, and AI summary

**Example:** Search "marketing agencies in Toronto" and get a fully populated sheet of 20 leads with AI summaries in under 2 minutes.

---

## Demo

_Screenshot coming soon_

---

## Tech Stack

- **Node.js** — runtime
- **SerpAPI** — Google Maps scraping
- **Anthropic Claude API** — AI lead summaries
- **Google Sheets API** — output delivery

---

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/chibunduekwunife/lead-pipeline.git
cd lead-pipeline
```

### 2. Install dependencies

```bash
npm install
```

### 3. Get your API keys

- **SerpAPI** — sign up at [serpapi.com](https://serpapi.com) (free tier available)
- **Anthropic API** — get your key at [console.anthropic.com](https://console.anthropic.com)
- **Google Cloud** — enable the Google Sheets API and create a service account, then download the credentials JSON file

### 4. Create a `.env` file

```
SERPAPI_KEY=your_serpapi_key
ANTHROPIC_API_KEY=your_anthropic_key
GOOGLE_SHEET_ID=your_google_sheet_id
```

### 5. Add your Google credentials

Place your downloaded Google service account JSON file in the project root and rename it to `credentials.json`.

### 6. Share your Google Sheet

Open your Google Sheet and share it with the `client_email` address found in `credentials.json`, with Editor access.

---

## Usage

Open `index.js` and update the last line with your target city and business type:

```javascript
main("Toronto", "landscaping companies")
```

Then run:

```bash
node index.js
```

Check your Google Sheet for the results.

---

## Use Cases

- **Sales teams** prospecting for local business clients
- **Marketing agencies** building targeted outreach lists
- **Freelancers** finding businesses that might need their services
- **Recruiters** identifying companies hiring in a specific area

---

## Notes

- SerpAPI free tier includes 100 searches/month
- Each run consumes one SerpAPI search and one Anthropic API call per lead
- Google Sheets API is free within standard usage limits
