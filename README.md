# AURA

AURA is a Smart Personal Finance Super-App that unifies payments, stock investing, and digital loans inside a single AI-driven interface. The system uses a multi-agent architecture with automated workflows built through n8n, providing real-time balance updates, stock recommendations, loan verification, underwriting, and monthly financial reports.
🚀 Key Features
1. Secure Authentication
Google Sign-In for user login
Direct access to the Home Dashboard
2. Home Dashboard
Credit score display
Dummy bank balance
Recent transactions and payments
AI assistant (AURA) for financial insights
Monthly AI-generated financial reports
3. “Money Making or Taking” Hub
Two main options:
Stocks (Money Making)
Loans (Money Taking)
📈 Stock Module
One-time authentication with stock broking app
Real-time balance sync using:
Secure /update-balance REST API
Webhook-based updates
AI suggests low-risk, stable stocks based on user profile
Users buy stocks via text (e.g., “Buy 3 shares of X”)
Instant confirmation/invoice displayed in UI
💰 Loan Module
Collects required info:
Phone number, salary slip, ID proof, cash flow, credit score
AI agents handle:
Verification (ID + phone validation)
Underwriting (income, credit score, loan eligibility)
If approved → Auto-generated Loan Sanction PDF
If rejected → Clear message shown to user
🧠 AI Agents Used
AURA – Insights + monthly reports
Master Agent – Orchestrates stock/loan flows
Stock Advisor Agent – Gives low-risk stock suggestions
Trade Execution Agent – Processes buy commands
Verification Agent – Validates identity
Underwriting Agent – Checks repayment eligibility
Sanction Generator – Creates formal sanction PDF
🔗 API & Real-Time Architecture
/update-balance Endpoint
Secure REST API to update user balances
Webhook support for stock trades or loan updates
Real-time UI updates without page refresh
All changes logged with timestamps
🧩 Tech Stack
Frontend: React / Flutter / Web (to be chosen)
Backend: Node.js / Express
Automation: n8n
Database: MongoDB / PostgreSQL
AI Models: ChatGPT agents
PDF Engine: Auto PDF generator module
Auth: Google OAuth
🎯 Business Models
B2C
Direct users: students, young professionals
Revenue: subscriptions, loan fees, brokerage commissions
B2B
Partners: fintechs, NBFCs, brokers, neobanks
Revenue: API licensing, SaaS, revenue share
🔄 How It Works (Flow Summary)
User logs in → Dashboard loads credit score, balance, insights
User selects Stocks or Loans
AI agents guide the user step-by-step
APIs handle balance updates, validations, loans, and trades
AURA generates monthly reports automatically
📦 Installation & Setup
git clone <repo-link>
cd finance-ai-app
npm install
npm start
Configure environment variables:
GOOGLE_OAUTH_CLIENT_ID
BROKER_API_KEY
N8N_WEBHOOK_URL
DATABASE_URL
🧪 Testing
Unit tests for agents
API testing using Postman
Workflow testing in n8n sandbox
📜 License
Open-source for educational and hackathon usage.
👥 Team
AI Workflow Developer
Frontend Developer
Backend/API Engineer
UI/UX Designer
If you want, I can also generate:
✅ PROJECT REPORT (PDF)
✅ PITCH DECK
✅ DEMO SCRIPT
Just tell me!





ChatGPT can make mistakes. Check important info. See Cookie Preferences.
