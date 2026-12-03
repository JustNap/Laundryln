# LaundryIn — Desktop Web Application

LaundryIn is an academic MVP prototype for a laundry pickup, tracking, and delivery platform. This project was reorganized from the exported Figma Make source into smaller React + TypeScript modules while preserving the original blue visual identity and most of the supplied UI styling.

## Requirements

- Node.js 20.19+ (recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Create a production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`. Deploy the contents of that folder to a static web host such as Netlify.

## Project structure

```text
LaundryIn/
├── public/
├── src/
│   ├── components/
│   │   ├── Brand.tsx
│   │   ├── Button.tsx
│   │   ├── Header.tsx
│   │   ├── Modal.tsx
│   │   ├── ProfilePanel.tsx
│   │   ├── Sidebar.tsx
│   │   └── UI.tsx
│   ├── pages/
│   │   ├── Admin.tsx
│   │   ├── Auth.tsx
│   │   ├── Courier.tsx
│   │   ├── Customer.tsx
│   │   ├── Landing.tsx
│   │   └── Partner.tsx
│   ├── services/
│   │   └── orderService.ts
│   ├── styles/
│   │   └── index.css
│   ├── App.tsx
│   ├── main.tsx
│   ├── types.ts
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Demo roles

The login screen lets the user select one of four roles: Customer, Mitra Laundry, Kurir, and Admin. Use any email address and a password of at least six characters. The prototype does not perform real authentication.

## Prototype data and limitations

- Orders and demo user details are stored in browser `localStorage`.
- New customer orders can be seen by the partner and admin dashboards; eligible orders appear in courier tasks as their statuses change.
- Payment, courier tracking, map display, and image uploads are demonstrations only. No real payment, GPS, or backend service is connected.
- To reset prototype data, clear site data/localStorage for the local website, including `laundryin_orders` and `laundryin_user`.

## Design notes

The stylesheet retains the supplied LaundryIn palette: blue `#3678BE`, navy `#17365D`, light blue `#EAF3FC`, and turquoise `#36B6A0`. The project is optimized for desktop/laptop presentation, consistent with the selected desktop-only direction.
