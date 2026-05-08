# FinNova AI - AI-Powered FinTech Platform

FinNova AI is a futuristic personal finance and expense management ecosystem, combining the best of Mint, Walnut, Revolut, and Stripe dashboards into a unified enterprise-grade platform. It features AI-powered insights, anomaly detection, secure token exchange architecture, and a stunning futuristic UI.

## Features

- **Advanced Expense Tracking:** Add, edit, categorize, and split transactions with receipt attachments.
- **Budget Management:** Set monthly/category budgets and receive AI-driven recommendations.
- **Smart Analytics:** Real-time visualization using Recharts for income/expense trends.
- **AI Financial Assistant:** Powered by Ollama/DeepSeek to analyze spending patterns and provide insights.
- **Fraud Detection:** Automated anomaly detection for suspicious transactions.
- **Enterprise Security:** AES encryption, robust JWT/OAuth integration, rate limiting, and comprehensive audit logs.
- **Futuristic UI/UX:** Built with Tailwind CSS, Framer Motion, and GSAP, featuring glassmorphism, animated gradients, and neon highlights.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP, Recharts
- **Backend:** Node.js, Next.js API Routes, Prisma ORM
- **Database/Cache:** PostgreSQL, Redis
- **Authentication:** NextAuth (Google, GitHub, Email/Password)
- **AI Integration:** Local LLM integration via Ollama

## Architecture Diagram

```mermaid
graph TD;
    A[Client UI - Next.js] -->|REST / WebSocket| B(Next.js API Routes);
    B -->|Prisma| C[(PostgreSQL)];
    B -->|Caching| D[(Redis)];
    B -->|HTTP| E(Ollama AI Service);
    B -->|NextAuth| F[OAuth Providers];
```

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-repo/finnova-ai.git
   cd finnova-ai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy the `.env.example` to `.env` (create one) and set up the variables:
   ```env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/finnova?schema=public"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your_secret_key"
   OLLAMA_URL="http://localhost:11434"
   ```

4. **Database Setup:**
   Run the Prisma migration to set up PostgreSQL.
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Start Application:**
   ```bash
   npm run dev
   ```

## Docker Setup

Use `docker-compose` to run the complete environment (PostgreSQL, Redis, Ollama, App).

```bash
docker-compose up -d
```

## Deployment

### Vercel
Connect your GitHub repository to Vercel and set your environment variables. Vercel automatically detects Next.js configuration.

### Render
You can deploy the app on Render using the provided `Dockerfile`. Link the repository and deploy as a Docker container.

## API Documentation
(Placeholder for robust API docs, Swagger integration coming soon)

## Contributing
1. Fork the repo.
2. Create a feature branch.
3. Commit your changes.
4. Push to the branch.
5. Open a Pull Request.

## License
MIT License
