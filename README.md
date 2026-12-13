# Knight Frank – Global Investment Portal

Investment property portal prototype developed as part of the Knight Frank AI Intern Technical Challenge.

## Overview

The portal allows investors to explore commercial real estate investment opportunities across global markets through an interactive and intuitive interface.

It includes property discovery, investment filtering, property comparisons, and an AI-powered conversational assistant.

## Features

- **Investor Dashboard** – Overview of investment opportunities.
- **Property Marketplace** – Browse global commercial property listings.
- **Advanced Search & Filters** – Filter by region, asset class, tenure, and yield.
- **Property Details** – View investment information and property highlights.
- **Investment Map** – Explore property locations geographically.
- **AI Investment Assistant** – Ask investment-related questions using Google Gemini.
- **Favourites** – Save interesting investment opportunities.
- **Property Comparison** – Compare selected investment assets.
- **Recently Viewed** – Access previously explored properties.
- **Contact & Enquiry** – Submit property-related enquiries.
- **Authentication** – Demo login and protected investor portal.

## Technology Stack

- Next.js
- JavaScript
- Tailwind CSS
- Google Gemini API
- Leaflet / OpenStreetMap
- Lucide React

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/usmanqamar123/kf-investment-portal.git
cd kf-investment-portal
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
AUTH_SECRET=your_random_secret
DEMO_EMAIL=your_demo_email
DEMO_PASSWORD=your_demo_password
```

Never commit `.env.local` or expose API keys publicly.

### 4. Run the development server

```bash
npm run dev
```

Open http://localhost:3000.

AI Assistant

The portal integrates Google's Gemini API to support conversational investment property discovery.

The assistant is designed to answer questions related to the portal's property dataset and investment opportunities.

Project Status

Prototype developed for the Knight Frank Global Investment Portal technical assessment.

Disclaimer

This is an assessment prototype. Property information and investment figures are sample data and should not be treated as actual investment advice.