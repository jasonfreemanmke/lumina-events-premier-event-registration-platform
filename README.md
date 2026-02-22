# Lumina Events - Premier Event Registration Platform

[aureliabutton]

**Lumina Events** is a visually stunning, high-performance event registration platform built on Cloudflare Workers. It features a captivating landing page for a flagship conference, a seamless multi-step registration flow, mock payment processing, and a digital ticket system with QR code generation.

The platform leverages **Cloudflare Durable Objects** for real-time inventory management (ticket counts) and registration persistence, ensuring data consistency even during high-traffic periods. The UI is crafted with **shadcn/ui** components, enhanced with **Framer Motion** for sophisticated animations, and styled with a vibrant, professional color palette.

## 🚀 Key Features

- **Stunning Visual Experience**: High-impact hero section with parallax effects, speaker grids, and agenda timelines.
- **Seamless Registration Flow**: A multi-step wizard guiding users through personal info, ticket selection, and payment.
- **Real-Time Inventory**: Powered by Cloudflare Durable Objects to manage ticket availability instantly and prevent overbooking.
- **Mock Payment Simulation**: A realistic credit card interface that validates inputs and simulates processing states.
- **Digital Tickets**: Instant generation of personalized virtual tickets with unique QR codes.
- **Responsive Design**: Flawless experience across mobile, tablet, and desktop devices.

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, TypeScript
- **Styling**: Tailwind CSS, Shadcn UI, Lucide React
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Backend**: Cloudflare Workers, Hono
- **Storage**: Cloudflare Durable Objects (Entity Pattern)
- **Validation**: Zod
- **Utilities**: React QR Code, React Confetti

## 📦 Installation & Setup

This project uses **Bun** as the package manager. Ensure you have Bun installed on your machine.

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd lumina_events
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Start the development server**
   ```bash
   bun run dev
   ```
   This command starts the Vite development server. Open http://localhost:5173 to view the application.

## 💻 Development

### Project Structure
- `src/`: Frontend React application
  - `components/`: Reusable UI components (shadcn/ui)
  - `pages/`: Application views (Home, Registration, Ticket)
  - `hooks/`: Custom React hooks
  - `lib/`: Utilities and API clients
- `worker/`: Cloudflare Worker backend
  - `index.ts`: Worker entry point
  - `user-routes.ts`: API route definitions
  - `entities.ts`: Durable Object entity definitions
  - `core-utils.ts`: Core storage utilities

### Backend Development
The backend runs on Cloudflare Workers using Hono. API routes are defined in `worker/user-routes.ts`. The project uses a specific "Entity" pattern to interact with Durable Objects for storage.

**Note:** Do not modify `worker/index.ts` or `worker/core-utils.ts` as they contain core infrastructure logic.

## 🚀 Deployment

You can deploy this application to Cloudflare Workers using the button below or via the command line.

[aureliabutton]

### Manual Deployment

1. **Build the project**
   ```bash
   bun run build
   ```

2. **Deploy to Cloudflare**
   ```bash
   bun run deploy
   ```

This will build the frontend assets and deploy the Worker to your Cloudflare account.

## 📝 License

This project is licensed under the MIT License.