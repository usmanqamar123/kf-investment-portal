# Knight Frank – Global Investment Portal

A commercial real estate investment portal developed for international investors to learn about the opportunity and invest.

## Overview

The Knight Frank Global Investment Portal is designed to provide investors with an intuitive way to discover, explore and compare commercial real estate investment opportunities.

The platform combines investment property discovery, geographical exploration, investment filtering and a conversational AI assistant to simplify the investment research experience.

The current prototype uses investment opportunity data sourced from the supplied UK & Ireland Investment Opportunities material (October 2024), with an application structure designed to support expansion into additional markets.

## Key Features

### Investor Experience
- **Investor Dashboard** – Overview of investment opportunities and platform activity.
- **Property Marketplace** – Browse commercial real estate investment opportunities.
- **Advanced Search & Filters** – Filter opportunities by region, asset class, price, tenure and yield.
- **Property Details** – Explore property information, investment highlights and financial details.
- **Investment Map** – Explore property locations using an interactive map.
- **Favourites** – Save investment opportunities for future reference.
- **Property Comparison** – Compare selected investment opportunities.
- **Recently Viewed** – Quickly access previously explored properties.
- **Recommendations** – Discover opportunities based on investment preferences.
- **Contact & Enquiry** – Submit enquiries about investment opportunities.

### AI Investment Assistant
- Conversational investment property discovery powered by Google Gemini.
- Natural-language questions about investment opportunities.
- Assistance with searching by location, asset class, budget and expected yield.
- Responses based on investment data provided to the assistant.

### Administration
- Add and edit investment opportunities.
- Archive, restore and delete properties.
- Manage investment visibility and confidentiality.
- Upload supporting property information and documents.
- Generate investment memorandum PDFs.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | Component-based user interface |
| JavaScript | Application logic |
| Tailwind CSS | Responsive styling |
| Google Gemini API | Conversational AI assistant |
| Leaflet | Interactive maps |
| OpenStreetMap | Map tiles and geographical visualisation |
| Lucide React | Icons |
| localStorage | Browser-side preferences and user interactions |
| IndexedDB | Browser-side storage where applicable |
| Git & GitHub | Version control |

## Application Architecture

The application uses a component-based Next.js architecture.

- **Pages:** Investor dashboard, property marketplace, property details and administration.
- **Components:** Reusable navigation, property cards, filters, maps and interface elements.
- **Library:** Investment data, property utilities and shared application logic.
- **API Routes:** Server-side functionality, including authentication, AI assistant requests and memorandum generation.
- **Browser Storage:** Supports prototype-level persistence of selected user interactions and locally managed data.

The current prototype uses a local investment dataset rather than a central production database.

## Getting Started

### Prerequisites

- Node.js (LTS recommended).
- npm.
- Google Gemini API key.

### 1. Clone the Repository

```bash
git clone https://github.com/usmanqamar123/kf-investment-portal.git

cd kf-investment-portal
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key

AUTH_SECRET=your_random_secret

DEMO_EMAIL=your_demo_email

DEMO_PASSWORD=your_demo_password
```

Replace the placeholder values with your own credentials.

Never commit `.env.local` or expose API keys publicly.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production Build

To verify the production build:

```bash
npm run build
```

Start the production server using:

```bash
npm run start
```

## AI Integration

### Google Gemini API

The platform integrates Google's Gemini API to provide conversational assistance for investment discovery.

The assistant is designed to help users:

- Explore commercial investment opportunities.
- Find properties using investment criteria.
- Ask questions about available property information.
- Discover opportunities based on location, asset class, price and yield.


## Prototype Limitations

This project is an assessment prototype and is not intended for production investment transactions.

The current implementation does not include:

- A central production database.
- Live property listing feeds or real-time market data.
- Production CRM integrations.
- Enterprise-grade authentication and authorisation.
- Centralised multi-user data synchronisation.
- Production-grade cloud document and media storage.

Investment information is based on supplied source material and should not be treated as verified live availability or investment advice.

## Future Enhancements

Potential next development phases include:

- Database integration and centralised investment management.
- Secure role-based access control.
- Live property and market data integrations.
- CRM and third-party service integrations.
- Persistent cloud-based document and media management.
- Production deployment, monitoring and security improvements.

## Project Status

**Completed.**

## Disclaimer

This platform is a demonstration prototype. Property information, investment figures and opportunity details are provided for demonstration purposes only. They do not constitute financial or investment advice, nor do they represent confirmation of current property availability.