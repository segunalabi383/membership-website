# Membership Website

A modern, full-featured membership platform built with Next.js, TypeScript, and Stripe. This platform provides subscription management, content gating, member dashboards, and admin tools.

## Features

### Core Features
- **Authentication**: Email-based login with NextAuth.js
- **Subscription Management**: Stripe integration with trials, coupons, upgrades/downgrades
- **Content Gating**: Tier-based access control for pages, videos, and downloads
- **Member Dashboard**: Billing management, account controls, and content access
- **Admin Panel**: Content publishing, member management, and analytics
- **Transactional Emails**: Welcome, receipts, and renewal notifications
- **Responsive Design**: Mobile-first design with Tailwind CSS

### Membership Tiers
- **Free**: Basic features, up to 100 members
- **Pro**: Advanced features, up to 1,000 members
- **Premium**: Full features, unlimited members

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Next.js API routes, Prisma ORM
- **Database**: PostgreSQL (Supabase)
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **Email**: SMTP (configurable)
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ 
- Docker and Docker Compose (recommended)
- Stripe account
- SMTP email service (optional)

### Installation

#### Option 1: Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd membership-website
   ```

2. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   # Database (Docker)
   DATABASE_URL="postgresql://membership_user:membership_password@localhost:5432/membership_db"
   
   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   
   # Stripe
   STRIPE_PUBLISHABLE_KEY="pk_test_..."
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."
   
   # Email (optional)
   SMTP_HOST="smtp.gmail.com"
   SMTP_PORT="587"
   SMTP_USER="your-email@gmail.com"
   SMTP_PASS="your-app-password"
   ```

3. **Start the database**
   ```bash
   npm run docker:db
   ```

4. **Install dependencies and set up database**
   ```bash
   npm install
   npm run db:generate
   npm run db:push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

#### Option 2: Manual Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd membership-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up PostgreSQL database**
   - Install PostgreSQL locally
   - Create a database named `membership_db`
   - Update `DATABASE_URL` in `.env.local`

4. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```

5. **Set up the database**
   ```bash
   npm run db:generate
   npm run db:push
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

### Docker Commands

```bash
# Start database services only
npm run docker:db

# Start full development environment
npm run docker:dev

# Start production environment
npm run docker:prod

# Stop all services
npm run docker:down

# Clean up (removes volumes)
npm run docker:clean
```

## Stripe Setup

### 1. Create Stripe Products and Prices

1. Go to your Stripe Dashboard
2. Navigate to Products
3. Create products for Pro and Premium plans
4. Create recurring prices for each product
5. Copy the price IDs and add them to your environment variables:
   ```env
   STRIPE_PRO_PRICE_ID="price_..."
   STRIPE_PREMIUM_PRICE_ID="price_..."
   ```

### 2. Set up Webhooks

1. Go to Stripe Dashboard > Webhooks
2. Add endpoint: `https://yourdomain.com/api/webhooks/stripe`
3. Select these events:
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
4. Copy the webhook secret to your environment variables

## Database Schema

The application uses the following main entities:

- **Users**: Member accounts with authentication and subscription info
- **Subscriptions**: Stripe subscription data and status
- **Content**: Gated content with tier requirements
- **Orders**: Payment records and transaction history
- **Coupons**: Discount codes and promotional offers

## API Routes

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/[...nextauth]` - NextAuth.js endpoints

### Subscriptions
- `POST /api/subscriptions/create` - Create new subscription
- `POST /api/subscriptions/cancel` - Cancel subscription
- `POST /api/webhooks/stripe` - Stripe webhook handler

### User Management
- `GET /api/user/profile` - Get user profile and subscription info

## Content Gating

Use the `ContentGate` component to protect content by membership tier:

```tsx
import { ContentGate } from '@/components/content/content-gate'

<ContentGate requiredTier="PRO">
  <YourPremiumContent />
</ContentGate>
```

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_URL` | Application URL | Yes |
| `NEXTAUTH_SECRET` | NextAuth.js secret key | Yes |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | Yes |
| `STRIPE_SECRET_KEY` | Stripe secret key | Yes |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | Yes |
| `SMTP_HOST` | SMTP server host | No |
| `SMTP_PORT` | SMTP server port | No |
| `SMTP_USER` | SMTP username | No |
| `SMTP_PASS` | SMTP password | No |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@yourdomain.com or create an issue in the GitHub repository.

## Roadmap

- [ ] Advanced analytics dashboard
- [ ] Mobile app integration
- [ ] Multi-language support
- [ ] Advanced content scheduling
- [ ] Community features
- [ ] API rate limiting
- [ ] Advanced security features
