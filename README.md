
# My Shop

My Shop is a modern e-commerce web application built with Next.js, Prisma, and Tailwind CSS. It features user authentication, product management, shopping cart, order processing, and Stripe integration for secure payments. The project is designed for scalability, maintainability, and a seamless user experience.

## Features

- User authentication (register, login, logout)
- Role-based access (admin, user)
- Product catalog with images and quick view
- Shopping cart and checkout flow
- Order management and order history
- Stripe payment integration
- Admin dashboard for product management
- Responsive design with Tailwind CSS
- Dark mode support

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [Prisma ORM](https://www.prisma.io/)
- [SQLite](https://www.sqlite.org/) (default, configurable)
- [Tailwind CSS](https://tailwindcss.com/)
- [Stripe API](https://stripe.com/)
- [Zustand](https://zustand-demo.pmnd.rs/) (state management)

## Getting Started

### Prerequisites
- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
	```bash
	git clone <your-repo-url>
	cd my-shop
	```
2. Install dependencies:
	```bash
	npm install
	# or
	yarn install
	# or
	pnpm install
	# or
	bun install
	```
3. Set up environment variables:
	- Copy `.env.example` to `.env` and fill in required values (e.g., `DATABASE_URL`, `STRIPE_SECRET_KEY`).
4. Run database migrations and seed data:
	```bash
	npx prisma migrate deploy
	npx prisma db seed
	```
5. Start the development server:
	```bash
	npm run dev
	```
6. Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

- Register a new account or log in.
- Browse products, add to cart, and proceed to checkout.
- Admins can add/edit products via the admin dashboard.
- View order history and details after purchase.

## Project Structure

- `src/app` – Application routes and pages
- `src/components` – Reusable UI components
- `src/lib` – Utility libraries (auth, session, prisma, store)
- `prisma/` – Prisma schema and migrations
- `public/` – Static assets (images, fonts)

## Contributing

Contributions are welcome! Please open issues or submit pull requests for improvements and bug fixes.

## License

This project is licensed under the ISC License.

---
Built with ❤️ using Next.js, Prisma, and Tailwind CSS.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
