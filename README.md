# KhojKaam

KhojKaam is a local hiring concept app for shopkeepers and helpers. It showcases a lightweight matching flow: helpers swipe through nearby job posts, shopkeepers browse nearby talent, and contacts unlock once a match is requested. The UI is mobile-first with a bottom navigation and uses mock data stored in a client-side Zustand store.

## Project Highlights

- Two personas: `Helper` and `Shopkeeper` with tailored home screens.
- Match scoring based on role, location, and availability.
- Contact unlock flow that surfaces matched contact details.
- Sample data for jobs and talent; no backend required.

## Tech Stack

- Next.js App Router
- React
- Tailwind CSS + daisyUI
- Zustand (client state)

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Scripts

- `npm run dev` – start the dev server
- `npm run build` – production build
- `npm run start` – run the production server
- `npm run lint` – lint the codebase

## Key Paths

- `src/app/page.tsx` – home feed and role-aware matching view
- `src/app/auth/page.tsx` – login/signup role selection
- `src/app/contacts/page.tsx` – unlocked contacts list
- `src/app/profile/page.tsx` – profile placeholder
- `src/features/jobs/store/useJobStore.ts` – Zustand store + mock data
- `src/features/jobs/model/constants.ts` – sample jobs, categories, locations
- `src/features/talent/data/sampleApplicants.ts` – sample talent cards

## Notes

- All data is mocked locally; there is no API integration yet.
- Contact unlock is simulated via client state.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
