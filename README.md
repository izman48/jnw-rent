# JNW Rent A Car

A modern car rental website for Sri Lanka built with Next.js, TypeScript, and PostgreSQL.

## Features

- 🏝️ Beautiful Sri Lanka image carousel on homepage
- 📝 Comprehensive booking form
- 🚗 Featured vehicles showcase
- 💾 PostgreSQL database with Prisma ORM
- 🖼️ Local image storage
- 📱 Responsive design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Image Handling**: Next.js Image component with local storage

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your PostgreSQL connection string:
```
DATABASE_URL="postgresql://user:password@localhost:5432/jnw_rent?schema=public"
```

3. Set up the database:
```bash
npx prisma migrate dev --name init
npx prisma generate
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The application uses three main models:

- **Vehicle**: Stores vehicle information, pricing, and specifications
- **Booking**: Manages customer bookings and reservations
- **CarouselImage**: Controls homepage carousel images

## Image Storage

Images are stored locally in the `public/images/` directory:
- `/public/images/carousel/` - Homepage carousel images
- `/public/images/vehicles/` - Vehicle photos

To add images:
1. Place your images in the appropriate directory
2. Update the component or database to reference the image path

## Project Structure

```
jnw-rent/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ImageCarousel.tsx
│   ├── BookingForm.tsx
│   ├── FeaturedVehicles.tsx
│   └── Footer.tsx
├── lib/                   # Utility functions
│   └── db.ts             # Prisma client
├── prisma/               # Database schema
│   └── schema.prisma
└── public/               # Static assets
    └── images/           # Image storage
```

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Database Commands

- `npx prisma studio` - Open Prisma Studio (database GUI)
- `npx prisma migrate dev` - Create and apply migrations
- `npx prisma generate` - Generate Prisma Client

## License

Private - All rights reserved
