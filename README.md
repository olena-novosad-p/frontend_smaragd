# Frontend Smaragd

Frontend application for MedPredict - a medical risk prediction system.

## Tech Stack

- **Vite** - Build tool
- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router** - Routing
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Project Structure

```
frontend_smaragd/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ui/           # Base UI components (Button, Card, Input, etc.)
│   │   ├── Layout.tsx    # Main layout wrapper
│   │   ├── Navigation.tsx
│   │   ├── Loader.tsx
│   │   └── PatientFormField.tsx
│   ├── pages/            # Page components
│   │   ├── Home.tsx
│   │   ├── PatientsList.tsx
│   │   ├── PatientDetails.tsx
│   │   ├── PatientCreate.tsx
│   │   └── PatientEdit.tsx
│   ├── services/         # API services
│   │   ├── api.ts
│   │   └── patientService.ts
│   ├── types/            # TypeScript types
│   │   └── patient.ts
│   ├── schemas/          # Form schemas and configs
│   │   └── patientSchema.ts
│   ├── lib/              # Utilities
│   │   └── utils.ts
│   ├── App.tsx           # Main app component with routing
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.js
```

## Getting Started

### Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## API Configuration

The frontend expects the backend API to be running at `http://localhost:8000` by default.

You can configure the API base URL by setting the `VITE_API_BASE_URL` environment variable:

```bash
# .env
VITE_API_BASE_URL=http://localhost:8000
```



