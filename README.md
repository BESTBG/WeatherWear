# WeatherWear

WeatherWear delivers AI‑assisted outfit recommendations that adapt to local weather and lightweight style preferences for practical, comfortable looks across casual, business, and evening scenarios.

## Features

- Weather‑aware outfit suggestions for casual, business, and evening categories with concise rationales tied to conditions.
- Geolocation‑driven weather via a forecast endpoint and route guards that keep pages protected by Clerk where required.
- Client‑side preferences stored in Clerk unsafeMetadata: gender, likeClothes, dislikeClothes, likeColors, and dislikeColours.
- Frontend built with React, Vite, Tailwind, React Router, and Redux Toolkit + RTK Query for state and caching.
- FastAPI backend orchestration with structured prompts that transform grounded text into strict schema JSON responses.

## Project Overview

- Objective: Reduce decision fatigue by translating real‑time weather signals and personal preferences into actionable outfits.
- Scope: MVP includes location resolution, weather fetch, protected routes, preference capture in Clerk metadata, and three recommendation modes; deeper wardrobe management and calendar integrations are out of scope for this release.
- Target Audience: Everyday users seeking quick, dependable outfit guidance tuned to local conditions and taste.

## Architecture

- Frontend: React + Vite app with route protection by Clerk, Tailwind styling, Redux Toolkit for state, and RTK Query for data lifecycles.
- Backend: FastAPI service exposing weather and recommendation endpoints, with prompt engineering to map grounded prose to strict JSON schemas.
- Data flow: On route mount, resolve city, hydrate weather if Redux is empty, compose the recommendation body with weather and Clerk preferences, then fetch and cache results.

## Tech Stack

- React, Vite, React Router, Tailwind CSS for fast UI development and consistent theming.
- Clerk for authentication and per‑user unsafeMetadata used to store gender and preference lists.
- Redux Toolkit + RTK Query to centralize state, conditional fetching, and normalized caching.
- FastAPI and httpx for typed endpoints and outbound weather requests with strict Pydantic models.

## Getting Started

- Prerequisites: Node.js and Python 3 with virtual environment tooling installed locally.
- Environment: Provide API keys and dev origins in frontend and backend .env files; bind dev servers on 0.0.0.0 for LAN testing if needed.
- Install: Run package installs in both frontend and backend directories and configure scripts for dev start commands.

## Configuration

- Frontend env: Set an API base pointing to the backend host and port used in development or deployment.
- Backend env: Configure weather API key and any model keys as well as allowed origins for CORS during development.
- Auth: Clerk is required for protected routes while public pages like landing, about, terms, privacy, and contact remain accessible.

## Running Locally

- Backend: Start FastAPI with a single app instance and CORSMiddleware registered before routes to ensure preflight responses.
- Frontend: Start the Vite dev server with explicit host configuration to enable cross‑device testing if desired.
- LAN testing: Access via the machine’s LAN IP from phones or other laptops to validate CORS and mixed origin behavior.

## Preferences

- Storage: Clerk unsafeMetadata holds gender, likeClothes, dislikeClothes, likeColors, and dislikeColours in minimal arrays.
- Usage: Outfit requests include these arrays and weather context fields so the backend can score candidates with both comfort and taste in mind.
- Edge cases: Empty arrays are sent without penalty and treated neutrally by the scoring logic.

## API Reference

- GET /v1/weather: Returns forecast data for a given city using the configured weather provider.
- POST /v1/casual | /v1/business | /v1/evening: Accepts city, localtime_epoch, temperature_c, gender, preference arrays, and weather context like humidity, precipitation, and wind.   
- Responses: Strict schema includes meta and a list of outfits with titles, items, colors, materials, and concise rationales.

## Development Notes

- State orchestration: Use RTK Query skip conditions to avoid requests until isLoaded, isSignedIn, city, and temperature are available.
- Reload resilience: Rehydrate Redux after hard refresh by fetching forecast on route mount when a city is known.
- UI patterns: Keep state changes in effects and presentational components pure to prevent re‑render loops.

## Troubleshooting

- CORS: Ensure a single FastAPI app with CORSMiddleware added before routers and exact Origins for dev hosts.
- LAN: Match frontend API base with backend host and port, and include the LAN origin within allowed origins for preflight.
- Maps: In Vite, import Leaflet marker images and override default icon URLs or place assets in the public directory for reliable paths.

## Roadmap

- Extend preference modeling with additional controls like fabric and fit once the minimal lists prove effective.
- Explore activity‑aware suggestions and calendar context after stabilizing the MVP experience.

## License

- This repository is intended for personal portfolio demonstration and is licensed to showcase code, architecture, and development practices.