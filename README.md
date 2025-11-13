# Spain Digital Nomad Visa Application Platform

A comprehensive web application to help digital nomads obtain their Spain Digital Nomad Visa with professional legal assistance.

## Features

### Marketing Website
- Modern landing page with hero section
- Feature showcase
- Integrated consultation booking system
- Responsive design with Mantine UI components

### Consultation Booking
- Calendar-based appointment scheduling
- Integration with lawyers' Google Calendars (to be implemented)
- Stripe payment processing (€30 for 30-minute consultation)
- Email and WhatsApp notifications for lawyers (to be implemented)

### Visa Application Portal
Multi-step application process with document management:

1. **Work Contract Step** - Upload and validate work contract
2. **Company Certificate Step** - Upload company documentation
3. **Degree/Expertise Proof Step** - Master's degree or employment proof
4. **Criminal Record Step** - Upload criminal record certificate
5. **Submit Application** - Final validation and submission

### Document Management
- Secure file upload with drag-and-drop
- Auto-save functionality
- Translation request workflow
- Document status tracking

### Communication
- Timeline-based notes system
- Real-time communication between applicant and lawyer

### Authentication
- NextAuth.js with Google OAuth and email/password
- Protected routes
- Role-based access (Applicant, Lawyer, Admin)

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI Library**: Mantine v7
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **File Upload**: React Dropzone
- **Icons**: Tabler Icons

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Stripe account
- Google Cloud Platform account (for OAuth)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd get-spain-nomad-visa-mantine
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your credentials.

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
├── app/
│   ├── api/                  # API routes
│   ├── app/                  # Main application (/app route)
│   ├── auth/                 # Authentication pages
│   ├── blog/                 # Blog (placeholder)
│   └── booking/              # Booking pages
├── components/
│   ├── application/          # Application form components
│   ├── marketing/            # Marketing page components
│   └── providers/            # Context providers
├── lib/
│   ├── auth.ts              # NextAuth configuration
│   ├── prisma.ts            # Prisma client
│   └── stripe.ts            # Stripe client
└── prisma/
    └── schema.prisma         # Database schema
```

## Upcoming Features

- [ ] Google Calendar integration for real-time availability
- [ ] WhatsApp notifications
- [ ] Email notifications via Resend
- [ ] AWS S3 file storage
- [ ] Lawyer dashboard
- [ ] Admin panel
- [ ] Translation quote workflow
- [ ] Invoice generation

## License

This project is licensed under the MIT License.
