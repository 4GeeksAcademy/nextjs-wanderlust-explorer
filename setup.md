# Travel Experiences Website - Setup Guide

A Next.js travel experiences discovery website with search, filtering, favorites, and user profiles.

## Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm/yarn

## Quick Start

```bash
# Create a new Next.js project
npx create-next-app@latest travel-experiences --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"

cd travel-experiences

# Install dependencies
pnpm add lucide-react

# Install shadcn/ui
pnpm dlx shadcn@latest init

# Add required shadcn components
pnpm dlx shadcn@latest add button card input badge select separator avatar
```

## Project Structure

```
travel-experiences/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx                    # Home page
│   ├── experiences/
│   │   ├── page.tsx                # Experiences listing
│   │   └── [id]/
│   │       └── page.tsx            # Experience detail
│   ├── favorites/
│   │   └── page.tsx                # Favorites page
│   └── profile/
│       └── page.tsx                # Profile page
├── components/
│   ├── app-shell.tsx
│   ├── experience-card.tsx
│   ├── footer.tsx
│   ├── header.tsx
│   └── ui/                         # shadcn components
├── context/
│   └── favorites-context.tsx
├── data/
│   └── experiences.ts              # 100 experience objects
└── lib/
    └── utils.ts
```

## File Contents

### 1. `app/globals.css`

```css
@import "tailwindcss";

@theme inline {
  --font-sans: "Inter", "Inter Fallback", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Playfair Display", "Playfair Display Fallback", ui-serif,
    Georgia, serif;

  --color-background: oklch(0.985 0.002 247);
  --color-foreground: oklch(0.205 0.02 264);
  --color-card: oklch(1 0 0);
  --color-card-foreground: oklch(0.205 0.02 264);
  --color-popover: oklch(1 0 0);
  --color-popover-foreground: oklch(0.205 0.02 264);
  --color-primary: oklch(0.432 0.108 162);
  --color-primary-foreground: oklch(0.985 0.002 247);
  --color-secondary: oklch(0.965 0.005 264);
  --color-secondary-foreground: oklch(0.205 0.02 264);
  --color-muted: oklch(0.965 0.005 264);
  --color-muted-foreground: oklch(0.556 0.02 264);
  --color-accent: oklch(0.646 0.145 52);
  --color-accent-foreground: oklch(0.205 0.02 264);
  --color-destructive: oklch(0.577 0.245 27.325);
  --color-destructive-foreground: oklch(0.985 0.002 247);
  --color-border: oklch(0.922 0.005 264);
  --color-input: oklch(0.922 0.005 264);
  --color-ring: oklch(0.432 0.108 162);
  --color-chart-1: oklch(0.432 0.108 162);
  --color-chart-2: oklch(0.646 0.145 52);
  --color-chart-3: oklch(0.398 0.07 227);
  --color-chart-4: oklch(0.828 0.189 84.429);
  --color-chart-5: oklch(0.769 0.188 70.08);
  --radius: 0.625rem;
  --color-sidebar-ring: oklch(0.432 0.108 162);
  --color-sidebar-border: oklch(0.922 0.005 264);
  --color-sidebar-accent-foreground: oklch(0.205 0.02 264);
  --color-sidebar-accent: oklch(0.965 0.005 264);
  --color-sidebar-primary-foreground: oklch(0.985 0.002 247);
  --color-sidebar-primary: oklch(0.432 0.108 162);
  --color-sidebar-foreground: oklch(0.556 0.02 264);
  --color-sidebar: oklch(0.985 0.002 247);
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}

.dark {
  --color-background: oklch(0.205 0.02 264);
  --color-foreground: oklch(0.985 0.002 247);
  --color-card: oklch(0.265 0.02 264);
  --color-card-foreground: oklch(0.985 0.002 247);
  --color-popover: oklch(0.265 0.02 264);
  --color-popover-foreground: oklch(0.985 0.002 247);
  --color-primary: oklch(0.532 0.128 162);
  --color-primary-foreground: oklch(0.205 0.02 264);
  --color-secondary: oklch(0.325 0.02 264);
  --color-secondary-foreground: oklch(0.985 0.002 247);
  --color-muted: oklch(0.325 0.02 264);
  --color-muted-foreground: oklch(0.708 0.02 264);
  --color-accent: oklch(0.746 0.165 52);
  --color-accent-foreground: oklch(0.205 0.02 264);
  --color-destructive: oklch(0.704 0.191 22.216);
  --color-destructive-foreground: oklch(0.985 0.002 247);
  --color-border: oklch(0.385 0.02 264);
  --color-input: oklch(0.385 0.02 264);
  --color-ring: oklch(0.532 0.128 162);
  --color-chart-1: oklch(0.532 0.128 162);
  --color-chart-2: oklch(0.746 0.165 52);
  --color-chart-3: oklch(0.498 0.09 227);
  --color-chart-4: oklch(0.828 0.189 84.429);
  --color-chart-5: oklch(0.769 0.188 70.08);
  --color-sidebar: oklch(0.265 0.02 264);
  --color-sidebar-foreground: oklch(0.708 0.02 264);
  --color-sidebar-primary: oklch(0.532 0.128 162);
  --color-sidebar-primary-foreground: oklch(0.205 0.02 264);
  --color-sidebar-accent: oklch(0.325 0.02 264);
  --color-sidebar-accent-foreground: oklch(0.985 0.002 247);
  --color-sidebar-border: oklch(0.385 0.02 264);
  --color-sidebar-ring: oklch(0.532 0.128 162);
}
```

### 2. `app/layout.tsx`

```tsx
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/app-shell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Wanderlust - Discover Extraordinary Experiences",
  description:
    "Explore curated travel experiences around the world. From adventure to culture, find your next unforgettable journey.",
  keywords: [
    "travel",
    "experiences",
    "adventure",
    "culture",
    "wellness",
    "nature",
    "food tours",
  ],
  authors: [{ name: "Wanderlust" }],
  openGraph: {
    title: "Wanderlust - Discover Extraordinary Experiences",
    description:
      "Explore curated travel experiences around the world. From adventure to culture, find your next unforgettable journey.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a7a5e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-background">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
```

### 3. `context/favorites-context.tsx`

```tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface FavoritesContextType {
  favorites: number[];
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  favoritesCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined
);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const isFavorite = (id: number) => favorites.includes(id);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        favoritesCount: favorites.length,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
```

### 4. `components/app-shell.tsx`

```tsx
"use client";

import { ReactNode } from "react";
import { FavoritesProvider } from "@/context/favorites-context";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <FavoritesProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </FavoritesProvider>
  );
}
```

### 5. `components/header.tsx`

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, X, Compass, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/context/favorites-context";
import { useState } from "react";

export function Header() {
  const pathname = usePathname();
  const { favoritesCount } = useFavorites();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/experiences", label: "Experiences" },
    { href: "/favorites", label: "Favorites" },
    { href: "/profile", label: "Profile" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Compass className="h-7 w-7 text-primary" />
          <span className="font-serif text-xl font-semibold tracking-tight">
            Wanderlust
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${
                isActive(link.href)
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary" />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Link href="/favorites">
            <Button variant="ghost" size="icon" className="relative">
              <Heart
                className={`h-5 w-5 ${
                  favoritesCount > 0 ? "fill-primary text-primary" : ""
                }`}
              />
              {favoritesCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  {favoritesCount}
                </span>
              )}
              <span className="sr-only">Favorites</span>
            </Button>
          </Link>
          <Link href="/profile">
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
              <span className="sr-only">Profile</span>
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
          <span className="sr-only">Toggle menu</span>
        </Button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t bg-background md:hidden">
          <nav className="container mx-auto flex flex-col px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-muted ${
                  isActive(link.href)
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
                {link.href === "/favorites" && favoritesCount > 0 && (
                  <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                    {favoritesCount}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
```

### 6. `components/footer.tsx`

```tsx
import Link from "next/link";
import { Compass, Mail, MapPin, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    explore: [
      { label: "All Experiences", href: "/experiences" },
      { label: "Adventure", href: "/experiences?category=Adventure" },
      { label: "Culture", href: "/experiences?category=Culture" },
      { label: "Food", href: "/experiences?category=Food" },
      { label: "Wellness", href: "/experiences?category=Wellness" },
      { label: "Nature", href: "/experiences?category=Nature" },
    ],
    company: [
      { label: "About Us", href: "#" },
      { label: "Our Team", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Blog", href: "#" },
    ],
    support: [
      { label: "Help Center", href: "#" },
      { label: "Safety Information", href: "#" },
      { label: "Cancellation Options", href: "#" },
      { label: "Contact Us", href: "#" },
      { label: "Accessibility", href: "#" },
    ],
    legal: [
      { label: "Terms of Service", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  };

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <Compass className="h-7 w-7 text-primary" />
              <span className="font-serif text-xl font-semibold tracking-tight">
                Wanderlust
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
              Discover extraordinary travel experiences around the world. From
              thrilling adventures to cultural immersions, we curate journeys
              that create lasting memories.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>123 Travel Street, Explorer City</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>hello@wanderlust.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-semibold text-foreground">Explore</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground">Company</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground">Support</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-muted-foreground">
            {currentYear} Wanderlust. All rights reserved.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
```

### 7. `components/experience-card.tsx`

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin, Star, Clock, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/context/favorites-context";
import type { Experience } from "@/data/experiences";

interface ExperienceCardProps {
  experience: Experience;
  variant?: "default" | "horizontal";
}

export function ExperienceCard({
  experience,
  variant = "default",
}: ExperienceCardProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(experience.id);

  const categoryColors: Record<string, string> = {
    Adventure: "bg-orange-100 text-orange-800 hover:bg-orange-100",
    Culture: "bg-purple-100 text-purple-800 hover:bg-purple-100",
    Food: "bg-red-100 text-red-800 hover:bg-red-100",
    Wellness: "bg-green-100 text-green-800 hover:bg-green-100",
    Nature: "bg-emerald-100 text-emerald-800 hover:bg-emerald-100",
  };

  if (variant === "horizontal") {
    return (
      <Card className="group overflow-hidden transition-all hover:shadow-lg">
        <div className="flex flex-col sm:flex-row">
          <div className="relative aspect-[4/3] sm:aspect-square sm:w-48 shrink-0">
            <Image
              src={experience.imageUrl}
              alt={experience.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
              onClick={(e) => {
                e.preventDefault();
                toggleFavorite(experience.id);
              }}
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  favorite ? "fill-red-500 text-red-500" : "text-gray-600"
                }`}
              />
            </Button>
          </div>
          <CardContent className="flex flex-1 flex-col justify-between p-4">
            <div>
              <div className="flex items-start justify-between gap-2">
                <Badge
                  variant="secondary"
                  className={categoryColors[experience.category]}
                >
                  {experience.category}
                </Badge>
                <div className="flex items-center gap-1 text-sm">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{experience.rating}</span>
                </div>
              </div>
              <Link href={`/experiences/${experience.id}`}>
                <h3 className="mt-2 font-semibold leading-tight text-foreground line-clamp-2 hover:text-primary transition-colors">
                  {experience.title}
                </h3>
              </Link>
              <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                <span className="line-clamp-1">{experience.destination}</span>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                {experience.duration && (
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {experience.duration}
                  </span>
                )}
                {experience.groupSize && (
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {experience.groupSize}
                  </span>
                )}
              </div>
              <p className="text-lg font-bold text-primary">
                ${experience.price}
              </p>
            </div>
          </CardContent>
        </div>
      </Card>
    );
  }

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div className="relative aspect-[4/3]">
        <Image
          src={experience.imageUrl}
          alt={experience.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-3 top-3 h-9 w-9 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(experience.id);
          }}
        >
          <Heart
            className={`h-5 w-5 transition-colors ${
              favorite ? "fill-red-500 text-red-500" : "text-gray-600"
            }`}
          />
        </Button>
        <Badge
          variant="secondary"
          className={`absolute left-3 top-3 ${categoryColors[experience.category]}`}
        >
          {experience.category}
        </Badge>
        <div className="absolute bottom-3 left-3 right-3">
          <div className="flex items-center gap-1 text-white">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{experience.rating}</span>
          </div>
        </div>
      </div>
      <CardContent className="p-4">
        <Link href={`/experiences/${experience.id}`}>
          <h3 className="font-semibold leading-tight text-foreground line-clamp-2 hover:text-primary transition-colors">
            {experience.title}
          </h3>
        </Link>
        <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          <span className="line-clamp-1">{experience.destination}</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {experience.duration && (
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {experience.duration}
              </span>
            )}
          </div>
          <p className="text-lg font-bold text-primary">${experience.price}</p>
        </div>
      </CardContent>
    </Card>
  );
}
```

### 8. `data/experiences.ts`

```ts
export interface Experience {
  id: number;
  title: string;
  description: string;
  category: "Adventure" | "Culture" | "Food" | "Wellness" | "Nature";
  destination: string;
  price: number;
  rating: number;
  imageUrl: string;
  duration?: string;
  groupSize?: string;
  highlights?: string[];
  included?: string[];
  notIncluded?: string[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    title: "Sunrise Hot Air Balloon Over Cappadocia",
    description: "Float above the fairy chimneys and ancient cave dwellings of Cappadocia as the sun rises over this magical landscape. Experience the surreal beauty of hundreds of balloons taking flight simultaneously while enjoying champagne breakfast upon landing.",
    category: "Adventure",
    destination: "Cappadocia, Turkey",
    price: 250,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 16",
    highlights: ["Sunrise flight", "Champagne breakfast", "Flight certificate", "Hotel pickup"],
    included: ["Round-trip transport", "1-hour flight", "Breakfast", "Insurance"],
    notIncluded: ["Gratuities", "Personal expenses"]
  },
  {
    id: 2,
    title: "Traditional Sushi Making Class in Tokyo",
    description: "Learn the art of sushi making from a master chef in the heart of Tokyo. Visit the famous Tsukiji outer market to select fresh ingredients, then craft your own nigiri and maki rolls in a professional kitchen.",
    category: "Food",
    destination: "Tokyo, Japan",
    price: 120,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 8",
    highlights: ["Market tour", "Hands-on cooking", "Sake pairing", "Recipe booklet"],
    included: ["All ingredients", "Chef instruction", "Lunch", "Sake tasting"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 3,
    title: "Machu Picchu Sunrise Trek",
    description: "Embark on an unforgettable journey to the ancient Incan citadel of Machu Picchu. Watch the sunrise illuminate the mystical ruins while learning about the fascinating history and culture of this UNESCO World Heritage Site.",
    category: "Culture",
    destination: "Cusco, Peru",
    price: 180,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 12",
    highlights: ["Sunrise viewing", "Guided tour", "Inca history", "Photo opportunities"],
    included: ["Entry tickets", "Guide", "Train tickets", "Lunch"],
    notIncluded: ["Huayna Picchu climb", "Gratuities"]
  },
  {
    id: 4,
    title: "Bali Wellness Retreat Day",
    description: "Immerse yourself in Balinese healing traditions with a full day of wellness activities. Experience traditional spa treatments, yoga overlooking rice terraces, and a healing ceremony with a local Balian.",
    category: "Wellness",
    destination: "Ubud, Bali",
    price: 150,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
    duration: "8 hours",
    groupSize: "Up to 6",
    highlights: ["Yoga session", "Spa treatments", "Healing ceremony", "Healthy meals"],
    included: ["All treatments", "Yoga class", "Lunch & snacks", "Transport"],
    notIncluded: ["Additional treatments", "Gratuities"]
  },
  {
    id: 5,
    title: "Northern Lights Chase in Iceland",
    description: "Hunt for the magical Aurora Borealis across the Icelandic wilderness. Your expert guide will take you to the best viewing spots away from light pollution, with hot chocolate and traditional treats to keep you warm.",
    category: "Nature",
    destination: "Reykjavik, Iceland",
    price: 130,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 20",
    highlights: ["Expert guide", "Aurora hunting", "Hot drinks", "Photography tips"],
    included: ["Transport", "Guide", "Hot chocolate", "Warm overalls"],
    notIncluded: ["Dinner", "Gratuities", "Camera equipment"]
  },
  // ... Generate 95 more experiences following this pattern
  // Below are additional experiences to reach 100 total
  {
    id: 6,
    title: "Safari Adventure in the Serengeti",
    description: "Witness the incredible wildlife of the Serengeti on an unforgettable safari adventure. See the Big Five and countless other species in their natural habitat while staying in luxury tented camps.",
    category: "Adventure",
    destination: "Serengeti, Tanzania",
    price: 450,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 6",
    highlights: ["Big Five viewing", "Expert naturalist", "Picnic lunch", "Sunset drinks"],
    included: ["Park fees", "Guide", "Meals", "Binoculars"],
    notIncluded: ["Accommodation", "Gratuities"]
  },
  {
    id: 7,
    title: "Ancient Rome Walking Tour",
    description: "Step back in time and explore the ancient wonders of Rome with an expert historian. Visit the Colosseum, Roman Forum, and Palatine Hill while hearing tales of gladiators, emperors, and daily life in ancient Rome.",
    category: "Culture",
    destination: "Rome, Italy",
    price: 75,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 15",
    highlights: ["Skip-the-line access", "Expert historian", "Colosseum arena floor", "Roman Forum"],
    included: ["Entry tickets", "Guide", "Headsets"],
    notIncluded: ["Transportation", "Food", "Gratuities"]
  },
  {
    id: 8,
    title: "Thai Cooking Class & Market Tour",
    description: "Learn to cook authentic Thai dishes in the culinary capital of Southeast Asia. Start with a visit to a local market to select fresh ingredients, then master classic recipes in a hands-on cooking class.",
    category: "Food",
    destination: "Bangkok, Thailand",
    price: 65,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 10",
    highlights: ["Market tour", "5 dishes", "Recipe booklet", "Vegetarian options"],
    included: ["All ingredients", "Instruction", "Lunch", "Recipes"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 9,
    title: "Dead Sea Float & Spa Experience",
    description: "Float effortlessly in the mineral-rich waters of the Dead Sea, the lowest point on Earth. Enjoy therapeutic mud treatments and world-class spa facilities overlooking this otherworldly landscape.",
    category: "Wellness",
    destination: "Dead Sea, Jordan",
    price: 95,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    duration: "6 hours",
    groupSize: "Up to 12",
    highlights: ["Dead Sea float", "Mud treatment", "Spa access", "Lunch included"],
    included: ["Transport", "Entry", "Mud", "Lunch", "Towels"],
    notIncluded: ["Additional treatments", "Gratuities"]
  },
  {
    id: 10,
    title: "Amazon Rainforest Expedition",
    description: "Venture deep into the Amazon rainforest on a guided expedition to discover incredible biodiversity. Spot exotic wildlife, learn about medicinal plants, and visit indigenous communities.",
    category: "Nature",
    destination: "Manaus, Brazil",
    price: 280,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 8",
    highlights: ["Wildlife spotting", "Jungle trek", "Community visit", "Canoe ride"],
    included: ["Guide", "Equipment", "Meals", "Transport"],
    notIncluded: ["Accommodation", "Gratuities", "Personal items"]
  },
  {
    id: 11,
    title: "Scuba Diving at the Great Barrier Reef",
    description: "Explore the underwater wonderland of the Great Barrier Reef, the world's largest coral reef system. Swim alongside sea turtles, colorful fish, and vibrant coral formations.",
    category: "Adventure",
    destination: "Cairns, Australia",
    price: 220,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    duration: "8 hours",
    groupSize: "Up to 20",
    highlights: ["2 dive sites", "All equipment", "Marine biologist", "Lunch included"],
    included: ["Boat trip", "Equipment", "Instructor", "Lunch"],
    notIncluded: ["Photos", "Gratuities"]
  },
  {
    id: 12,
    title: "Flamenco Show & Tapas in Seville",
    description: "Experience the passion of authentic flamenco in the art form's birthplace. Watch world-class dancers perform in an intimate tablao while savoring traditional Andalusian tapas and wine.",
    category: "Culture",
    destination: "Seville, Spain",
    price: 85,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 50",
    highlights: ["Intimate venue", "Top performers", "Tapas dinner", "Wine pairing"],
    included: ["Show tickets", "Tapas", "Wine", "Reserved seating"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 13,
    title: "Tuscan Wine & Olive Oil Tasting",
    description: "Journey through the rolling hills of Tuscany visiting boutique wineries and olive oil producers. Sample world-renowned Chianti wines paired with local cheeses, cured meats, and fresh-pressed olive oil.",
    category: "Food",
    destination: "Florence, Italy",
    price: 145,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80",
    duration: "7 hours",
    groupSize: "Up to 8",
    highlights: ["3 wineries", "Olive oil mill", "Light lunch", "Sommelier guide"],
    included: ["Transport", "Tastings", "Lunch", "Guide"],
    notIncluded: ["Wine purchases", "Gratuities"]
  },
  {
    id: 14,
    title: "Ayurvedic Retreat in Kerala",
    description: "Discover the ancient Indian healing tradition of Ayurveda in Kerala, the birthplace of this practice. Receive personalized treatments, yoga sessions, and Ayurvedic cuisine tailored to your dosha.",
    category: "Wellness",
    destination: "Kerala, India",
    price: 175,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 4",
    highlights: ["Dosha consultation", "Oil massage", "Yoga session", "Ayurvedic lunch"],
    included: ["All treatments", "Consultation", "Meals", "Transport"],
    notIncluded: ["Accommodation", "Additional treatments"]
  },
  {
    id: 15,
    title: "Glacier Hiking in Patagonia",
    description: "Strap on crampons and hike across the stunning Perito Moreno Glacier in Patagonia. Navigate through ice caves, crevasses, and seracs while surrounded by breathtaking Andean scenery.",
    category: "Nature",
    destination: "El Calafate, Argentina",
    price: 195,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 10",
    highlights: ["Glacier trek", "Ice formations", "Whiskey on glacial ice", "Expert guides"],
    included: ["Equipment", "Guide", "Lunch", "Transport"],
    notIncluded: ["Park entry", "Gratuities"]
  },
  {
    id: 16,
    title: "Bungee Jumping in Queenstown",
    description: "Take the ultimate leap of faith at the birthplace of commercial bungee jumping. Plunge from the historic Kawarau Bridge or the terrifying Nevis Bungy, the highest in Australasia.",
    category: "Adventure",
    destination: "Queenstown, New Zealand",
    price: 175,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1566664541277-38bc30a38f98?w=800&q=80",
    duration: "3 hours",
    groupSize: "Individual",
    highlights: ["Choice of jumps", "Video package", "Certificate", "T-shirt"],
    included: ["Jump", "Transport", "Certificate"],
    notIncluded: ["Photos/video", "Additional jumps"]
  },
  {
    id: 17,
    title: "Pyramids & Sphinx Private Tour",
    description: "Explore the last remaining wonder of the ancient world with an expert Egyptologist. Visit the Great Pyramids of Giza, the mysterious Sphinx, and learn secrets hidden for thousands of years.",
    category: "Culture",
    destination: "Cairo, Egypt",
    price: 110,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 4",
    highlights: ["Private guide", "Pyramid entry", "Camel ride option", "Photo stops"],
    included: ["Entry fees", "Egyptologist", "Transport", "Water"],
    notIncluded: ["Camel ride", "Pyramid interior", "Gratuities"]
  },
  {
    id: 18,
    title: "Bordeaux Wine Masterclass",
    description: "Become a wine connoisseur in the world's most famous wine region. Tour prestigious chateaux, learn tasting techniques from sommeliers, and sample legendary Bordeaux vintages.",
    category: "Food",
    destination: "Bordeaux, France",
    price: 195,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80",
    duration: "8 hours",
    groupSize: "Up to 8",
    highlights: ["3 chateaux", "Masterclass", "Gourmet lunch", "Wine purchases"],
    included: ["Transport", "Tastings", "Lunch", "Guide"],
    notIncluded: ["Wine purchases", "Gratuities"]
  },
  {
    id: 19,
    title: "Hot Springs & Mountain Meditation",
    description: "Rejuvenate body and mind in natural hot springs surrounded by the Swiss Alps. Combine thermal bathing with guided meditation and mindfulness practices in stunning mountain scenery.",
    category: "Wellness",
    destination: "Leukerbad, Switzerland",
    price: 135,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    duration: "6 hours",
    groupSize: "Up to 10",
    highlights: ["Thermal pools", "Meditation session", "Alpine views", "Spa lunch"],
    included: ["Entry", "Meditation class", "Lunch", "Locker"],
    notIncluded: ["Transportation", "Spa treatments", "Gratuities"]
  },
  {
    id: 20,
    title: "Galápagos Islands Snorkeling",
    description: "Swim with sea lions, marine iguanas, and penguins in the waters that inspired Darwin's theory of evolution. Explore volcanic coastlines and pristine reefs teeming with unique wildlife.",
    category: "Nature",
    destination: "Galápagos Islands, Ecuador",
    price: 285,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 12",
    highlights: ["3 snorkel sites", "Wildlife encounters", "Naturalist guide", "Lunch"],
    included: ["Equipment", "Guide", "Lunch", "Transport"],
    notIncluded: ["Park fees", "Wetsuit rental", "Gratuities"]
  },
  // Continuing with more experiences...
  {
    id: 21,
    title: "Dubai Desert Safari & Dune Bashing",
    description: "Experience the thrill of dune bashing in powerful 4x4 vehicles across the Arabian desert. End the day with a traditional Bedouin camp experience featuring belly dancing, henna, and a BBQ feast.",
    category: "Adventure",
    destination: "Dubai, UAE",
    price: 95,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=800&q=80",
    duration: "6 hours",
    groupSize: "Up to 6",
    highlights: ["Dune bashing", "Camel ride", "BBQ dinner", "Entertainment"],
    included: ["4x4 transport", "Camp experience", "Dinner", "Activities"],
    notIncluded: ["Quad biking", "Gratuities"]
  },
  {
    id: 22,
    title: "Angkor Wat Sunrise Experience",
    description: "Witness the magical sunrise over the iconic temples of Angkor Wat. Explore the ancient Khmer empire's architectural masterpieces with an expert guide revealing hidden details and history.",
    category: "Culture",
    destination: "Siem Reap, Cambodia",
    price: 65,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1569242840838-86a0b86af578?w=800&q=80",
    duration: "8 hours",
    groupSize: "Up to 10",
    highlights: ["Sunrise viewing", "Multiple temples", "Expert guide", "Lunch included"],
    included: ["Temple pass", "Guide", "Transport", "Lunch"],
    notIncluded: ["Gratuities", "Drinks"]
  },
  {
    id: 23,
    title: "Parisian Patisserie Workshop",
    description: "Master the art of French pastry making with a professional chef in Paris. Learn to create croissants, macarons, and tarts in a state-of-the-art kitchen in the heart of the city.",
    category: "Food",
    destination: "Paris, France",
    price: 150,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 8",
    highlights: ["Professional chef", "3 recipes", "Take home treats", "Recipe booklet"],
    included: ["All ingredients", "Chef instruction", "Coffee/tea", "Recipes"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 24,
    title: "Japanese Onsen & Ryokan Experience",
    description: "Immerse yourself in Japanese bathing culture at a traditional ryokan with natural hot springs. Experience tatami rooms, kaiseki cuisine, and the art of Japanese hospitality.",
    category: "Wellness",
    destination: "Hakone, Japan",
    price: 225,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1545579133-99bb5ab189bd?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 4",
    highlights: ["Private onsen", "Kaiseki meal", "Yukata provided", "Mt Fuji views"],
    included: ["Onsen access", "Lunch", "Yukata", "Transport"],
    notIncluded: ["Dinner", "Gratuities", "Accommodation"]
  },
  {
    id: 25,
    title: "Gorilla Trekking in Rwanda",
    description: "Trek through the misty mountains to encounter endangered mountain gorillas in their natural habitat. Spend a magical hour with a gorilla family, observing their behavior up close.",
    category: "Nature",
    destination: "Volcanoes National Park, Rwanda",
    price: 1500,
    rating: 5.0,
    imageUrl: "https://images.unsplash.com/photo-1521651201144-634f700b36ef?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 8",
    highlights: ["1 hour with gorillas", "Expert trackers", "Forest trek", "Certificate"],
    included: ["Permit", "Guide", "Park fees", "Lunch"],
    notIncluded: ["Transportation", "Porter", "Gratuities"]
  },
  {
    id: 26,
    title: "Skydiving Over Palm Jumeirah",
    description: "Experience the ultimate adrenaline rush with a tandem skydive over Dubai's iconic Palm Jumeirah. Freefall at 120mph before floating down with stunning views of the city skyline.",
    category: "Adventure",
    destination: "Dubai, UAE",
    price: 550,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=800&q=80",
    duration: "3 hours",
    groupSize: "Individual",
    highlights: ["Tandem jump", "Palm views", "Video package", "Certificate"],
    included: ["Training", "Jump", "Certificate"],
    notIncluded: ["Photos/video", "Transportation"]
  },
  {
    id: 27,
    title: "Vatican Museums After-Hours Tour",
    description: "Explore the Vatican Museums after the crowds have gone. Wander through the Sistine Chapel and Raphael Rooms in peaceful solitude with an expert art historian guide.",
    category: "Culture",
    destination: "Vatican City",
    price: 185,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 20",
    highlights: ["After-hours access", "Sistine Chapel", "Art historian", "Small group"],
    included: ["Skip-line entry", "Guide", "Headsets"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 28,
    title: "Mexican Street Food Tour",
    description: "Discover the vibrant flavors of Mexico City's legendary street food scene. Sample tacos, tamales, churros, and more from the city's best vendors and hidden gems.",
    category: "Food",
    destination: "Mexico City, Mexico",
    price: 55,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 12",
    highlights: ["10+ tastings", "Local markets", "Food history", "Mezcal tasting"],
    included: ["All food", "Drinks", "Guide"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 29,
    title: "Maldives Sunset Yoga & Spa",
    description: "Practice yoga on a private overwater platform as the sun sets over the Indian Ocean. Complete your wellness journey with a signature spa treatment using local coconut and island botanicals.",
    category: "Wellness",
    destination: "Maldives",
    price: 195,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 6",
    highlights: ["Sunset yoga", "Overwater platform", "Spa treatment", "Champagne"],
    included: ["Yoga session", "Spa treatment", "Champagne", "Healthy snacks"],
    notIncluded: ["Transportation", "Additional treatments"]
  },
  {
    id: 30,
    title: "Antarctic Peninsula Expedition",
    description: "Embark on the adventure of a lifetime to the frozen continent. Cruise through iceberg-filled waters, encounter penguins, seals, and whales, and set foot on Antarctica itself.",
    category: "Nature",
    destination: "Antarctic Peninsula",
    price: 8500,
    rating: 5.0,
    imageUrl: "https://images.unsplash.com/photo-1551415923-a2297c7fda79?w=800&q=80",
    duration: "10 days",
    groupSize: "Up to 100",
    highlights: ["Wildlife encounters", "Zodiac landings", "Expert naturalists", "Photography"],
    included: ["Cabin", "All meals", "Excursions", "Equipment"],
    notIncluded: ["Flights", "Travel insurance", "Gratuities"]
  },
  // Adding more diverse experiences...
  {
    id: 31,
    title: "Scottish Highland Whisky Trail",
    description: "Journey through the Scottish Highlands visiting legendary distilleries. Learn the secrets of single malt whisky production and taste rare expressions not available elsewhere.",
    category: "Food",
    destination: "Scottish Highlands, UK",
    price: 165,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800&q=80",
    duration: "9 hours",
    groupSize: "Up to 8",
    highlights: ["3 distilleries", "Exclusive tastings", "Highland scenery", "Pub lunch"],
    included: ["Transport", "Tastings", "Lunch", "Guide"],
    notIncluded: ["Whisky purchases", "Gratuities"]
  },
  {
    id: 32,
    title: "Costa Rica Zip Line Adventure",
    description: "Soar through the cloud forest canopy on an exhilarating zip line adventure. Experience the biodiversity of Costa Rica from a bird's eye view across multiple platforms.",
    category: "Adventure",
    destination: "Monteverde, Costa Rica",
    price: 85,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1570058050710-8a6d0e8a9e6c?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 12",
    highlights: ["13 zip lines", "Tarzan swing", "Rappelling", "Hanging bridges"],
    included: ["Equipment", "Guide", "Training"],
    notIncluded: ["Transportation", "Photos", "Gratuities"]
  },
  {
    id: 33,
    title: "Greek Island Sailing Adventure",
    description: "Sail the crystal-clear waters of the Aegean Sea, hopping between idyllic Greek islands. Swim in hidden coves, explore ancient ruins, and enjoy fresh seafood in charming harbors.",
    category: "Adventure",
    destination: "Santorini, Greece",
    price: 145,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 12",
    highlights: ["Catamaran sailing", "Swimming stops", "BBQ lunch", "Sunset views"],
    included: ["Sailing trip", "Lunch", "Drinks", "Snorkel gear"],
    notIncluded: ["Transportation to port", "Gratuities"]
  },
  {
    id: 34,
    title: "Moroccan Hammam & Spa Ritual",
    description: "Experience the traditional Moroccan bathing ritual in an authentic hammam. Enjoy steam, exfoliation with black soap and kessa glove, and relaxing massage with argan oil.",
    category: "Wellness",
    destination: "Marrakech, Morocco",
    price: 75,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=800&q=80",
    duration: "2 hours",
    groupSize: "Up to 4",
    highlights: ["Steam room", "Black soap scrub", "Argan massage", "Mint tea"],
    included: ["Full treatment", "Products", "Tea", "Robe & towels"],
    notIncluded: ["Transportation", "Gratuities", "Additional treatments"]
  },
  {
    id: 35,
    title: "New Zealand Hobbiton Movie Set Tour",
    description: "Step into Middle-earth at the original Hobbiton Movie Set from The Lord of the Rings and The Hobbit trilogies. Explore hobbit holes, gardens, and enjoy a drink at the Green Dragon Inn.",
    category: "Culture",
    destination: "Matamata, New Zealand",
    price: 85,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 20",
    highlights: ["44 hobbit holes", "Green Dragon Inn", "Behind-the-scenes", "Photo ops"],
    included: ["Guided tour", "Drink", "Transport from town"],
    notIncluded: ["Meals", "Gratuities"]
  },
  {
    id: 36,
    title: "Vietnamese Street Food by Motorbike",
    description: "Explore Saigon's vibrant street food scene from the back of a vintage Vespa. Zip through bustling streets to discover hidden eateries and sample the city's most delicious dishes.",
    category: "Food",
    destination: "Ho Chi Minh City, Vietnam",
    price: 75,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 8",
    highlights: ["Vespa ride", "6+ stops", "Local districts", "Beer tasting"],
    included: ["Vespa transport", "All food", "Drinks", "Guide"],
    notIncluded: ["Gratuities"]
  },
  {
    id: 37,
    title: "Canadian Rockies Wildlife Safari",
    description: "Search for bears, elk, moose, and wolves in the stunning Canadian Rockies. Expert naturalists guide you through Banff and Jasper National Parks in search of wildlife.",
    category: "Nature",
    destination: "Banff, Canada",
    price: 165,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 8",
    highlights: ["Wildlife spotting", "Park stops", "Mountain views", "Picnic lunch"],
    included: ["Transport", "Guide", "Binoculars", "Lunch"],
    notIncluded: ["Park fees", "Gratuities"]
  },
  {
    id: 38,
    title: "Barcelona Gaudí Architecture Tour",
    description: "Discover the fantastical world of Antoni Gaudí, Barcelona's most famous architect. Visit La Sagrada Familia, Park Güell, Casa Batlló, and other masterpieces of Catalan Modernism.",
    category: "Culture",
    destination: "Barcelona, Spain",
    price: 95,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 12",
    highlights: ["Skip-the-line", "Sagrada Familia", "Park Güell", "Architecture expert"],
    included: ["Entry tickets", "Guide", "Headsets"],
    notIncluded: ["Transportation", "Food", "Gratuities"]
  },
  {
    id: 39,
    title: "Hawaii Volcano Helicopter Tour",
    description: "Soar over active volcanoes and cascading waterfalls on a thrilling helicopter tour of Hawaii's Big Island. Witness the raw power of Kilauea and the lush valleys of this volcanic paradise.",
    category: "Adventure",
    destination: "Big Island, Hawaii",
    price: 295,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1565361762267-622f8d04e19e?w=800&q=80",
    duration: "2 hours",
    groupSize: "Up to 6",
    highlights: ["Active volcano", "Waterfalls", "Rainforest", "Doors-off option"],
    included: ["Helicopter tour", "Pilot narration", "Window seat guaranteed"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 40,
    title: "Indian Meditation & Yoga Retreat",
    description: "Deepen your practice at an ashram in the yoga capital of the world. Learn from experienced gurus, meditate by the Ganges, and embrace the spiritual energy of Rishikesh.",
    category: "Wellness",
    destination: "Rishikesh, India",
    price: 85,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 15",
    highlights: ["Yoga classes", "Meditation", "Ganges ceremony", "Vegetarian meals"],
    included: ["Classes", "Meals", "Ceremony", "Guide"],
    notIncluded: ["Accommodation", "Transportation", "Gratuities"]
  },
  // Continue adding more experiences to reach 100...
  {
    id: 41,
    title: "Norwegian Fjord Kayaking",
    description: "Paddle through the dramatic fjords of Norway, surrounded by towering cliffs and cascading waterfalls. This kayaking adventure offers an intimate way to experience Norway's most spectacular scenery.",
    category: "Adventure",
    destination: "Geirangerfjord, Norway",
    price: 125,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1520769490916-2fd14f8e928c?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 8",
    highlights: ["Fjord kayaking", "Waterfall views", "Wildlife spotting", "Picnic lunch"],
    included: ["Equipment", "Guide", "Lunch", "Dry bags"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 42,
    title: "Cuban Salsa Dancing & Mojitos",
    description: "Learn to dance salsa in the streets of Havana with local instructors. Experience the rhythm of Cuba, visit historic bars, and enjoy authentic mojitos in the city's best venues.",
    category: "Culture",
    destination: "Havana, Cuba",
    price: 65,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1503212029832-c4b3e63b7fb4?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 10",
    highlights: ["Salsa lesson", "Historic bars", "Mojitos", "Live music"],
    included: ["Dance class", "2 mojitos", "Bar entry", "Guide"],
    notIncluded: ["Transportation", "Additional drinks", "Gratuities"]
  },
  {
    id: 43,
    title: "Ethiopian Coffee Ceremony",
    description: "Experience the ancient art of Ethiopian coffee in the birthplace of coffee. Participate in a traditional coffee ceremony, roast beans over charcoal, and learn the cultural significance of this ritual.",
    category: "Food",
    destination: "Addis Ababa, Ethiopia",
    price: 45,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    duration: "2 hours",
    groupSize: "Up to 8",
    highlights: ["Traditional ceremony", "Bean roasting", "3 rounds of coffee", "Cultural insights"],
    included: ["Coffee ceremony", "Snacks", "Guide"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 44,
    title: "Finnish Lakeside Sauna Experience",
    description: "Embrace the Finnish way of life with an authentic lakeside sauna experience. Alternate between the heat of a wood-burning sauna and refreshing dips in a pristine forest lake.",
    category: "Wellness",
    destination: "Finnish Lakeland, Finland",
    price: 95,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1520333789090-1afc82db536a?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 6",
    highlights: ["Wood-fired sauna", "Lake swimming", "Finnish snacks", "Forest setting"],
    included: ["Sauna session", "Towels", "Snacks", "Beverages"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 45,
    title: "Borneo Orangutan Sanctuary Visit",
    description: "Visit a rehabilitation center dedicated to protecting endangered orangutans. Observe these incredible primates during feeding times and learn about conservation efforts in Borneo.",
    category: "Nature",
    destination: "Sabah, Malaysia",
    price: 85,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1586952518485-11b180e92764?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 15",
    highlights: ["Feeding observation", "Conservation talk", "Nature walk", "Sun bear center"],
    included: ["Entry fees", "Guide", "Transport"],
    notIncluded: ["Meals", "Gratuities"]
  },
  {
    id: 46,
    title: "South African Shark Cage Diving",
    description: "Come face-to-face with great white sharks from the safety of a reinforced cage. This thrilling encounter takes place in the shark capital of the world, Gansbaai.",
    category: "Adventure",
    destination: "Gansbaai, South Africa",
    price: 165,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 20",
    highlights: ["Cage diving", "Multiple sharks", "Marine biologist", "Breakfast included"],
    included: ["Boat trip", "Equipment", "Breakfast", "Hot drinks"],
    notIncluded: ["Transportation", "Photos", "Gratuities"]
  },
  {
    id: 47,
    title: "Berlin Wall & Cold War Walking Tour",
    description: "Trace the history of divided Berlin with an expert historian. Visit Checkpoint Charlie, the Berlin Wall Memorial, and hear stories of escape attempts and life behind the Iron Curtain.",
    category: "Culture",
    destination: "Berlin, Germany",
    price: 25,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 20",
    highlights: ["Berlin Wall", "Checkpoint Charlie", "Historical stories", "Expert guide"],
    included: ["Walking tour", "Guide", "Map"],
    notIncluded: ["Museum entries", "Transportation", "Gratuities"]
  },
  {
    id: 48,
    title: "Peruvian Ceviche Cooking Class",
    description: "Master Peru's iconic dish with a Lima chef. Visit a local fish market, learn to prepare various ceviche styles, and discover the secrets behind this tangy, refreshing classic.",
    category: "Food",
    destination: "Lima, Peru",
    price: 85,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 8",
    highlights: ["Market visit", "3 ceviche styles", "Pisco sour", "Recipe booklet"],
    included: ["All ingredients", "Chef instruction", "Drinks", "Recipes"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 49,
    title: "Thai Massage Training Course",
    description: "Learn the ancient art of Thai massage from masters in Chiang Mai. This hands-on course teaches traditional techniques passed down through generations of Thai healers.",
    category: "Wellness",
    destination: "Chiang Mai, Thailand",
    price: 95,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 12",
    highlights: ["Traditional techniques", "Practice sessions", "Certificate", "Lunch included"],
    included: ["Training", "Materials", "Certificate", "Lunch"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 50,
    title: "Victoria Falls Sunset Cruise",
    description: "Cruise the Zambezi River as the sun sets behind Victoria Falls. Spot hippos, crocodiles, and elephants while enjoying drinks and canapes aboard a luxury riverboat.",
    category: "Nature",
    destination: "Victoria Falls, Zimbabwe",
    price: 75,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
    duration: "2 hours",
    groupSize: "Up to 40",
    highlights: ["Sunset views", "Wildlife spotting", "Drinks included", "Canapes"],
    included: ["Cruise", "Drinks", "Snacks"],
    notIncluded: ["Park fees", "Transportation", "Gratuities"]
  },
  // Adding more to reach 100...
  {
    id: 51,
    title: "Petra by Night Experience",
    description: "Walk through the Siq canyon illuminated by 1,500 candles to reach the iconic Treasury. Listen to traditional Bedouin music and stories under the starlit sky of this ancient wonder.",
    category: "Culture",
    destination: "Petra, Jordan",
    price: 35,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1579606032821-4e6161c81571?w=800&q=80",
    duration: "2 hours",
    groupSize: "Up to 200",
    highlights: ["Candlelit walk", "Treasury viewing", "Bedouin music", "Tea service"],
    included: ["Entry", "Tea", "Performance"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 52,
    title: "Portuguese Wine & Port Tasting",
    description: "Explore the historic port wine cellars of Porto and taste exceptional wines from the Douro Valley. Learn about the centuries-old tradition of port wine production.",
    category: "Food",
    destination: "Porto, Portugal",
    price: 85,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 10",
    highlights: ["Historic cellars", "Port tasting", "Wine pairing", "River views"],
    included: ["Tastings", "Guide", "Light snacks"],
    notIncluded: ["Transportation", "Lunch", "Gratuities"]
  },
  {
    id: 53,
    title: "Mongolia Nomad Homestay",
    description: "Live with a nomadic family in the Mongolian steppe. Help with daily activities, ride horses across endless grasslands, and sleep in a traditional ger under the stars.",
    category: "Adventure",
    destination: "Mongolian Steppe, Mongolia",
    price: 125,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 4",
    highlights: ["Nomad lifestyle", "Horse riding", "Traditional meals", "Stargazing"],
    included: ["Homestay", "Meals", "Activities", "Guide"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 54,
    title: "Bhutan Tiger's Nest Monastery Trek",
    description: "Trek to the iconic Tiger's Nest Monastery, clinging impossibly to a cliff face in the Himalayan kingdom of Bhutan. Discover Buddhist traditions and breathtaking mountain scenery.",
    category: "Culture",
    destination: "Paro, Bhutan",
    price: 145,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1553990158-69de7ef4efd8?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 10",
    highlights: ["Monastery visit", "Mountain views", "Buddhist culture", "Local guide"],
    included: ["Entry", "Guide", "Lunch", "Transport"],
    notIncluded: ["Photography fees", "Gratuities"]
  },
  {
    id: 55,
    title: "Croatian Truffle Hunting",
    description: "Hunt for precious truffles in the forests of Istria with trained dogs and expert hunters. Conclude with a truffle-infused feast at a family estate.",
    category: "Food",
    destination: "Istria, Croatia",
    price: 155,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 8",
    highlights: ["Truffle hunting", "Trained dogs", "Truffle lunch", "Wine pairing"],
    included: ["Hunt experience", "5-course lunch", "Wine", "Guide"],
    notIncluded: ["Transportation", "Truffle purchases", "Gratuities"]
  },
  {
    id: 56,
    title: "Icelandic Glacier Hiking",
    description: "Strap on crampons and explore the otherworldly landscape of an Icelandic glacier. Navigate ice formations, crevasses, and sinkholes with experienced glacier guides.",
    category: "Adventure",
    destination: "Skaftafell, Iceland",
    price: 145,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1520769490916-2fd14f8e928c?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 12",
    highlights: ["Glacier walk", "Ice formations", "Photo opportunities", "Equipment included"],
    included: ["Equipment", "Guide", "Safety gear"],
    notIncluded: ["Transportation", "Food", "Gratuities"]
  },
  {
    id: 57,
    title: "Istanbul Bosphorus Dinner Cruise",
    description: "Sail between two continents as you dine on Turkish cuisine aboard a traditional wooden boat. Watch the city's minarets and palaces illuminate as night falls over the Bosphorus.",
    category: "Food",
    destination: "Istanbul, Turkey",
    price: 95,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 50",
    highlights: ["Bosphorus cruise", "Turkish dinner", "Live entertainment", "City views"],
    included: ["Cruise", "Dinner", "Drinks", "Entertainment"],
    notIncluded: ["Hotel pickup", "Gratuities"]
  },
  {
    id: 58,
    title: "Jamaican Blue Mountain Coffee Tour",
    description: "Visit the legendary Blue Mountains where some of the world's finest coffee is grown. Tour a working plantation, learn the craft of coffee production, and taste exceptional brews.",
    category: "Food",
    destination: "Blue Mountains, Jamaica",
    price: 95,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    duration: "6 hours",
    groupSize: "Up to 10",
    highlights: ["Plantation tour", "Coffee tasting", "Mountain views", "Jamaican breakfast"],
    included: ["Tour", "Tastings", "Breakfast", "Transport"],
    notIncluded: ["Coffee purchases", "Gratuities"]
  },
  {
    id: 59,
    title: "Swedish Northern Lights Glamping",
    description: "Watch the Northern Lights from a heated glass igloo in Swedish Lapland. Experience the magic of the Arctic while staying warm and comfortable in this unique accommodation.",
    category: "Nature",
    destination: "Swedish Lapland, Sweden",
    price: 395,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=800&q=80",
    duration: "Overnight",
    groupSize: "2 per igloo",
    highlights: ["Glass igloo", "Aurora viewing", "Dinner & breakfast", "Sauna access"],
    included: ["Accommodation", "Meals", "Sauna", "Arctic clothing"],
    notIncluded: ["Transportation", "Activities", "Gratuities"]
  },
  {
    id: 60,
    title: "New Orleans Jazz & History Walk",
    description: "Explore the birthplace of jazz through its historic neighborhoods. Visit legendary jazz clubs, learn about the music's origins, and experience live performances along the way.",
    category: "Culture",
    destination: "New Orleans, USA",
    price: 45,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1568454537842-d933259bb258?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 15",
    highlights: ["French Quarter", "Jazz history", "Live music", "Historic sites"],
    included: ["Walking tour", "Guide", "Club entry"],
    notIncluded: ["Food & drinks", "Gratuities"]
  },
  // Final stretch to 100...
  {
    id: 61,
    title: "Maori Cultural Experience",
    description: "Immerse yourself in Maori culture with a traditional welcome ceremony, cultural performances, and hangi feast cooked in an earth oven. Learn ancient customs and the haka dance.",
    category: "Culture",
    destination: "Rotorua, New Zealand",
    price: 115,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1589802829985-817e51171b92?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 50",
    highlights: ["Welcome ceremony", "Cultural show", "Hangi dinner", "Haka participation"],
    included: ["Cultural experience", "Dinner", "Transport"],
    notIncluded: ["Gratuities", "Souvenirs"]
  },
  {
    id: 62,
    title: "Colombian Coffee Farm Stay",
    description: "Stay at a working coffee farm in Colombia's Coffee Triangle. Learn every step of coffee production from seed to cup, and wake up to stunning Andean mountain views.",
    category: "Food",
    destination: "Salento, Colombia",
    price: 85,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 10",
    highlights: ["Farm tour", "Coffee picking", "Roasting demo", "Tasting session"],
    included: ["Tour", "All tastings", "Lunch", "Transport"],
    notIncluded: ["Accommodation", "Gratuities"]
  },
  {
    id: 63,
    title: "Singapore Hawker Food Tour",
    description: "Discover Singapore's legendary hawker culture with a local guide. Sample iconic dishes like chili crab, Hainanese chicken rice, and laksa at the city's best hawker centers.",
    category: "Food",
    destination: "Singapore",
    price: 75,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 10",
    highlights: ["10+ dishes", "Multiple hawker centers", "Food history", "Local guide"],
    included: ["All food", "Drinks", "Guide"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 64,
    title: "Tanzanian Walking Safari",
    description: "Experience the African bush on foot with expert Maasai guides. Track wildlife, learn bushcraft skills, and connect with nature in ways impossible from a vehicle.",
    category: "Nature",
    destination: "Ngorongoro, Tanzania",
    price: 225,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 6",
    highlights: ["Walking safari", "Maasai guides", "Wildlife tracking", "Bush breakfast"],
    included: ["Safari", "Guides", "Meals", "Park fees"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 65,
    title: "Austrian Alpine Wellness Retreat",
    description: "Rejuvenate in the Austrian Alps with panoramic mountain views and world-class spa facilities. Enjoy thermal baths, alpine hay treatments, and meditation in pristine natural surroundings.",
    category: "Wellness",
    destination: "Tyrol, Austria",
    price: 185,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 8",
    highlights: ["Thermal baths", "Alpine treatments", "Mountain views", "Organic lunch"],
    included: ["Spa access", "Treatments", "Lunch", "Robe rental"],
    notIncluded: ["Transportation", "Additional treatments", "Gratuities"]
  },
  {
    id: 66,
    title: "Philippine Island Hopping Adventure",
    description: "Explore the stunning islands of Palawan on a traditional bangka boat. Swim in crystal lagoons, snorkel over coral gardens, and relax on pristine white sand beaches.",
    category: "Adventure",
    destination: "El Nido, Philippines",
    price: 55,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 12",
    highlights: ["4 islands", "Secret lagoon", "Snorkeling", "Beach BBQ"],
    included: ["Boat trip", "Lunch", "Snorkel gear", "Guide"],
    notIncluded: ["Lagoon fees", "Gratuities"]
  },
  {
    id: 67,
    title: "Japanese Tea Ceremony Experience",
    description: "Learn the meditative art of the Japanese tea ceremony from a trained tea master. Understand the philosophy of ichigo ichie and prepare matcha in a traditional tatami room.",
    category: "Culture",
    destination: "Kyoto, Japan",
    price: 65,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80",
    duration: "2 hours",
    groupSize: "Up to 6",
    highlights: ["Tea ceremony", "Matcha preparation", "Japanese sweets", "Cultural insights"],
    included: ["Ceremony experience", "Matcha", "Sweets", "Photos"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 68,
    title: "Australian Outback Camping",
    description: "Camp under the stars in Australia's Red Centre near Uluru. Experience Aboriginal storytelling, bush tucker tasting, and sunrise at the sacred monolith.",
    category: "Nature",
    destination: "Uluru, Australia",
    price: 295,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?w=800&q=80",
    duration: "Overnight",
    groupSize: "Up to 16",
    highlights: ["Uluru sunset/sunrise", "Stargazing", "Aboriginal culture", "Bush dinner"],
    included: ["Camping", "Meals", "Activities", "Guide"],
    notIncluded: ["Sleeping bags", "Gratuities"]
  },
  {
    id: 69,
    title: "Brazilian Capoeira Workshop",
    description: "Learn the Afro-Brazilian martial art of capoeira from masters in Salvador. Combine dance, acrobatics, and music in this unique cultural experience.",
    category: "Culture",
    destination: "Salvador, Brazil",
    price: 45,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 15",
    highlights: ["Capoeira basics", "Music & rhythm", "History lesson", "Live roda"],
    included: ["Workshop", "Traditional clothing", "Refreshments"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 70,
    title: "Swiss Chocolate Making Workshop",
    description: "Create your own Swiss chocolate in a hands-on workshop led by master chocolatiers. Learn tempering techniques and craft pralines, truffles, and chocolate bars to take home.",
    category: "Food",
    destination: "Zurich, Switzerland",
    price: 125,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 10",
    highlights: ["Chocolate making", "Take-home treats", "Expert instruction", "Tastings"],
    included: ["All materials", "Instruction", "Your creations", "Hot chocolate"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 71,
    title: "Greek Orthodox Monastery Tour",
    description: "Visit the spectacular monasteries of Meteora, perched impossibly atop towering rock pillars. Learn about Orthodox Christianity and the monks who built these sanctuaries.",
    category: "Culture",
    destination: "Meteora, Greece",
    price: 75,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 12",
    highlights: ["3 monasteries", "Panoramic views", "Expert guide", "Photo stops"],
    included: ["Transport", "Entry fees", "Guide"],
    notIncluded: ["Lunch", "Gratuities"]
  },
  {
    id: 72,
    title: "Canadian Ice Fishing Adventure",
    description: "Try traditional ice fishing on a frozen Canadian lake. Drill through the ice, set your lines, and hopefully catch your dinner in this quintessential winter experience.",
    category: "Adventure",
    destination: "Yukon, Canada",
    price: 145,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1518457607834-9f7bfc0e0aa6?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 6",
    highlights: ["Ice fishing", "Heated tent", "Hot lunch", "Northern wilderness"],
    included: ["Equipment", "Guide", "Lunch", "Warm drinks"],
    notIncluded: ["Transportation", "Fishing license", "Gratuities"]
  },
  {
    id: 73,
    title: "Indian Classical Dance Workshop",
    description: "Learn the ancient art of Bharatanatyam or Kathak from professional dancers in India. Understand the stories, mudras, and expressions that make classical Indian dance so captivating.",
    category: "Culture",
    destination: "Chennai, India",
    price: 55,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1504699708968-38e1e05c60de?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 10",
    highlights: ["Dance basics", "Costume elements", "History & stories", "Performance"],
    included: ["Workshop", "Traditional accessories", "Tea & snacks"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 74,
    title: "Lapland Husky Sledding",
    description: "Mush your own team of huskies across the frozen landscapes of Finnish Lapland. Experience the thrill of dog sledding through snow-covered forests and pristine wilderness.",
    category: "Adventure",
    destination: "Rovaniemi, Finland",
    price: 195,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 8",
    highlights: ["Drive your sled", "Husky farm visit", "Arctic lunch", "Reindeer encounter"],
    included: ["Sledding", "Thermal suit", "Lunch", "Transport"],
    notIncluded: ["Gratuities"]
  },
  {
    id: 75,
    title: "Argentinian Tango Lesson & Milonga",
    description: "Learn to dance the passionate tango in Buenos Aires. Take a lesson with professional dancers, then join a real milonga to practice your moves with locals.",
    category: "Culture",
    destination: "Buenos Aires, Argentina",
    price: 75,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 12",
    highlights: ["Private lesson", "Milonga entry", "Wine included", "Live music"],
    included: ["Lesson", "Milonga entry", "Wine", "Snacks"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 76,
    title: "Vietnamese Lantern Making Workshop",
    description: "Craft your own traditional Vietnamese silk lantern in the ancient town of Hoi An. Learn the delicate art form from local artisans and take home your creation.",
    category: "Culture",
    destination: "Hoi An, Vietnam",
    price: 35,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80",
    duration: "2 hours",
    groupSize: "Up to 8",
    highlights: ["Hands-on crafting", "Take home lantern", "Artisan guidance", "Tea service"],
    included: ["All materials", "Instruction", "Your lantern", "Tea"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 77,
    title: "Scottish Castle & Loch Tour",
    description: "Explore the dramatic Scottish Highlands, visiting ancient castles and searching for the legendary Loch Ness monster. Journey through stunning scenery steeped in history.",
    category: "Culture",
    destination: "Inverness, Scotland",
    price: 85,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 16",
    highlights: ["Urquhart Castle", "Loch Ness cruise", "Highland scenery", "Local stories"],
    included: ["Transport", "Castle entry", "Cruise", "Guide"],
    notIncluded: ["Lunch", "Gratuities"]
  },
  {
    id: 78,
    title: "Slovenian Cave & Castle Adventure",
    description: "Explore the magical underworld of Postojna Cave and the cliffside Predjama Castle. Discover dramatic stalactites, underground rivers, and the legend of the robber baron.",
    category: "Nature",
    destination: "Postojna, Slovenia",
    price: 95,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1558985250-27a406d64cb3?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 15",
    highlights: ["Cave train ride", "Stalactites", "Castle tour", "Baby dragons"],
    included: ["Entry tickets", "Cave train", "Guide", "Transport"],
    notIncluded: ["Lunch", "Gratuities"]
  },
  {
    id: 79,
    title: "South Korean Temple Stay",
    description: "Experience the meditative life of Buddhist monks at a traditional Korean temple. Participate in rituals, meditation, tea ceremonies, and enjoy temple cuisine.",
    category: "Wellness",
    destination: "Gyeongju, South Korea",
    price: 95,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 10",
    highlights: ["Meditation sessions", "108 bows", "Temple meals", "Cultural immersion"],
    included: ["Temple stay", "Meals", "Monk guidance", "Uniform"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 80,
    title: "Mexican Day of the Dead Tour",
    description: "Experience Mexico's most colorful tradition during Día de los Muertos. Visit decorated cemeteries, create ofrendas, and witness this beautiful celebration of life and death.",
    category: "Culture",
    destination: "Oaxaca, Mexico",
    price: 75,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1509721434272-b79147e0e708?w=800&q=80",
    duration: "6 hours",
    groupSize: "Up to 12",
    highlights: ["Cemetery visit", "Altar making", "Traditional food", "Cultural insights"],
    included: ["Tour", "Craft materials", "Food & drinks", "Guide"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 81,
    title: "Hong Kong Dim Sum & Tea Tour",
    description: "Discover the art of yum cha at Hong Kong's best dim sum restaurants. Learn proper tea etiquette and sample endless varieties of these delicate Cantonese delicacies.",
    category: "Food",
    destination: "Hong Kong",
    price: 85,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1576577445504-6af96477db52?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 8",
    highlights: ["3 restaurants", "20+ dishes", "Tea pairing", "Local secrets"],
    included: ["All food", "Tea", "Guide"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 82,
    title: "Antarctic Kayaking Expedition",
    description: "Paddle through iceberg-filled waters alongside penguins and seals in Antarctica. This intimate kayaking experience offers unparalleled access to the frozen continent.",
    category: "Adventure",
    destination: "Antarctic Peninsula",
    price: 750,
    rating: 5.0,
    imageUrl: "https://images.unsplash.com/photo-1551415923-a2297c7fda79?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 8",
    highlights: ["Iceberg paddling", "Wildlife encounters", "Expedition guide", "Dry suit"],
    included: ["Kayak & gear", "Dry suit", "Guide", "Hot drinks"],
    notIncluded: ["Expedition cruise", "Gratuities"]
  },
  {
    id: 83,
    title: "Portuguese Azulejo Tile Painting",
    description: "Create your own hand-painted Portuguese azulejo tile with master artisans. Learn traditional techniques passed down through centuries in this iconic art form.",
    category: "Culture",
    destination: "Lisbon, Portugal",
    price: 55,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 10",
    highlights: ["Traditional techniques", "Your own tile", "History lesson", "Studio tour"],
    included: ["Materials", "Instruction", "Your tile", "Refreshments"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 84,
    title: "Maldives Dolphin Watching & Snorkeling",
    description: "Cruise the Maldives in search of playful dolphins before snorkeling with sea turtles and colorful reef fish. The perfect combination of wildlife and underwater adventure.",
    category: "Nature",
    destination: "Maldives",
    price: 125,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 12",
    highlights: ["Dolphin cruise", "2 snorkel sites", "Sunset views", "Refreshments"],
    included: ["Boat trip", "Snorkel gear", "Drinks", "Guide"],
    notIncluded: ["Resort pickup", "Gratuities"]
  },
  {
    id: 85,
    title: "Balinese Cooking & Market Tour",
    description: "Explore a traditional Balinese market before cooking authentic dishes in a beautiful outdoor kitchen overlooking rice terraces. Master the flavors of this island paradise.",
    category: "Food",
    destination: "Ubud, Bali",
    price: 55,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 10",
    highlights: ["Market visit", "Rice terrace setting", "5 dishes", "Cookbook"],
    included: ["All ingredients", "Market tour", "Lunch", "Recipes"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 86,
    title: "Namibian Desert Stargazing",
    description: "Experience some of the darkest skies on Earth in the Namib Desert. An astronomer guides you through the southern hemisphere constellations and celestial wonders.",
    category: "Nature",
    destination: "NamibRand, Namibia",
    price: 95,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 12",
    highlights: ["Zero light pollution", "Telescope viewing", "Astronomer guide", "Desert dinner"],
    included: ["Stargazing session", "Telescope use", "Dinner", "Drinks"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 87,
    title: "German Beer Hall & Brewery Tour",
    description: "Experience authentic Bavarian beer culture in Munich's legendary beer halls. Tour a historic brewery, learn about beer purity laws, and enjoy traditional food pairings.",
    category: "Food",
    destination: "Munich, Germany",
    price: 75,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1571047399553-cb73e116a5c9?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 15",
    highlights: ["3 beer halls", "Brewery tour", "Traditional food", "Beer history"],
    included: ["Beer tastings", "Pretzels", "Guide", "Brewery entry"],
    notIncluded: ["Transportation", "Full meals", "Gratuities"]
  },
  {
    id: 88,
    title: "Egyptian Felucca Sunset Sail",
    description: "Glide along the Nile River in a traditional felucca sailboat as the sun sets over Aswan. Watch ancient temples glow golden as fishermen cast their nets.",
    category: "Nature",
    destination: "Aswan, Egypt",
    price: 35,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=800&q=80",
    duration: "2 hours",
    groupSize: "Up to 8",
    highlights: ["Traditional sailing", "Sunset views", "Temple sights", "Nubian tea"],
    included: ["Felucca ride", "Tea", "Snacks"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 89,
    title: "Costa Rican Rainforest Night Walk",
    description: "Discover the nocturnal wonders of the Costa Rican rainforest. Spot red-eyed tree frogs, sleeping birds, and other creatures that come alive after dark.",
    category: "Nature",
    destination: "La Fortuna, Costa Rica",
    price: 45,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80",
    duration: "2 hours",
    groupSize: "Up to 10",
    highlights: ["Night wildlife", "Expert naturalist", "Flashlights provided", "Frog spotting"],
    included: ["Guided walk", "Equipment", "Guide"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 90,
    title: "Greek Cooking Class & Wine Pairing",
    description: "Cook authentic Greek dishes using recipes passed down through generations. Learn to make moussaka, tzatziki, and baklava, paired with local wines from Santorini.",
    category: "Food",
    destination: "Santorini, Greece",
    price: 115,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 10",
    highlights: ["5 dishes", "Wine pairing", "Caldera views", "Recipe booklet"],
    included: ["All ingredients", "Instruction", "Wines", "Recipes"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 91,
    title: "Nepal Sunrise at Annapurna",
    description: "Trek to Poon Hill for one of the most spectacular mountain sunrises on Earth. Watch the sun illuminate the Annapurna range and Dhaulagiri in a breathtaking natural display.",
    category: "Adventure",
    destination: "Pokhara, Nepal",
    price: 145,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    duration: "2 days",
    groupSize: "Up to 10",
    highlights: ["Sunrise trek", "Mountain views", "Local village", "Guide & porter"],
    included: ["Guide", "Lodge stay", "Meals", "Permits"],
    notIncluded: ["Personal equipment", "Gratuities"]
  },
  {
    id: 92,
    title: "Venice Mask Making Workshop",
    description: "Create your own traditional Venetian mask with master artisans. Learn centuries-old techniques of papier-mâché, painting, and decoration in this iconic art form.",
    category: "Culture",
    destination: "Venice, Italy",
    price: 95,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 8",
    highlights: ["Mask creation", "Traditional techniques", "Your mask to keep", "Studio tour"],
    included: ["All materials", "Instruction", "Your mask", "Prosecco"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 93,
    title: "Hawaiian Traditional Luau",
    description: "Experience an authentic Hawaiian luau with traditional music, hula dancing, and a feast prepared in an underground imu oven. Learn about Polynesian culture and history.",
    category: "Culture",
    destination: "Maui, Hawaii",
    price: 145,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 200",
    highlights: ["Imu ceremony", "Buffet dinner", "Cultural show", "Fire dancing"],
    included: ["Dinner", "Drinks", "Show", "Lei greeting"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 94,
    title: "Kenyan Maasai Village Visit",
    description: "Visit an authentic Maasai village in Kenya and learn about their unique culture. Participate in traditional dancing, see their homes, and hear stories of life on the savanna.",
    category: "Culture",
    destination: "Maasai Mara, Kenya",
    price: 55,
    rating: 4.5,
    imageUrl: "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=800&q=80",
    duration: "3 hours",
    groupSize: "Up to 12",
    highlights: ["Village tour", "Traditional dance", "Craft market", "Warrior stories"],
    included: ["Village entry", "Guide", "Dance participation"],
    notIncluded: ["Transportation", "Purchases", "Gratuities"]
  },
  {
    id: 95,
    title: "Turkish Hot Air Balloon Festival",
    description: "Float over the otherworldly landscape of Cappadocia during the annual balloon festival. Witness hundreds of colorful balloons rising against fairy chimneys and ancient caves.",
    category: "Adventure",
    destination: "Cappadocia, Turkey",
    price: 285,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 20",
    highlights: ["Festival flight", "Photo opportunities", "Champagne toast", "Certificate"],
    included: ["Balloon flight", "Champagne", "Certificate", "Transport"],
    notIncluded: ["Gratuities", "Photos"]
  },
  {
    id: 96,
    title: "Canadian Northern Lights & Igloo",
    description: "Watch the Northern Lights from a heated glass-topped igloo in the Canadian Arctic. This unique accommodation offers comfort while viewing the aurora borealis.",
    category: "Nature",
    destination: "Yellowknife, Canada",
    price: 450,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=800&q=80",
    duration: "Overnight",
    groupSize: "2 per igloo",
    highlights: ["Glass igloo", "Aurora viewing", "Dinner", "Photography tips"],
    included: ["Accommodation", "Dinner", "Breakfast", "Arctic gear"],
    notIncluded: ["Transportation", "Activities", "Gratuities"]
  },
  {
    id: 97,
    title: "Spanish Paella Cooking Experience",
    description: "Learn to cook authentic Valencian paella over an open fire. Visit a local market, select fresh ingredients, and master Spain's most famous dish with a local chef.",
    category: "Food",
    destination: "Valencia, Spain",
    price: 95,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=800&q=80",
    duration: "4 hours",
    groupSize: "Up to 10",
    highlights: ["Market tour", "Wood fire cooking", "Sangria making", "Paella pan"],
    included: ["All ingredients", "Instruction", "Lunch", "Wine"],
    notIncluded: ["Transportation", "Gratuities"]
  },
  {
    id: 98,
    title: "Thai Elephant Sanctuary Visit",
    description: "Meet rescued elephants at an ethical sanctuary in Chiang Mai. Feed, bathe, and walk with these gentle giants while learning about conservation efforts.",
    category: "Nature",
    destination: "Chiang Mai, Thailand",
    price: 85,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 12",
    highlights: ["Elephant interaction", "Feeding & bathing", "Conservation talk", "Organic lunch"],
    included: ["Sanctuary entry", "Activities", "Lunch", "Transport"],
    notIncluded: ["Gratuities"]
  },
  {
    id: 99,
    title: "Irish Whiskey Distillery Tour",
    description: "Explore the heritage of Irish whiskey at historic distilleries. Learn about triple distillation, taste rare expressions, and discover why Irish whiskey is experiencing a renaissance.",
    category: "Food",
    destination: "Dublin, Ireland",
    price: 115,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800&q=80",
    duration: "5 hours",
    groupSize: "Up to 12",
    highlights: ["3 distilleries", "Tastings", "Blending experience", "Pub lunch"],
    included: ["Transport", "Entry fees", "Tastings", "Lunch"],
    notIncluded: ["Purchases", "Gratuities"]
  },
  {
    id: 100,
    title: "Chilean Patagonia Horseback Ride",
    description: "Ride through the dramatic landscapes of Torres del Paine on horseback. Follow in the footsteps of gauchos across vast pampas with views of glaciers and granite towers.",
    category: "Adventure",
    destination: "Torres del Paine, Chile",
    price: 195,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    duration: "Full day",
    groupSize: "Up to 8",
    highlights: ["Gaucho guides", "Pampas riding", "Mountain views", "Asado lunch"],
    included: ["Horse & equipment", "Guide", "Lunch", "Transport"],
    notIncluded: ["Park fees", "Gratuities"]
  }
];

// Helper functions
export const categories = ["Adventure", "Culture", "Food", "Wellness", "Nature"] as const;

export const destinations = [...new Set(experiences.map(e => e.destination))].sort();

export function getExperienceById(id: number): Experience | undefined {
  return experiences.find(e => e.id === id);
}

export function getExperiencesByCategory(category: string): Experience[] {
  return experiences.filter(e => e.category === category);
}

export function searchExperiences(term: string): Experience[] {
  const regex = new RegExp(term, 'i');
  return experiences.filter(e => regex.test(e.title));
}

export function filterExperiences(
  searchTerm?: string,
  category?: string,
  destination?: string
): Experience[] {
  return experiences.filter(experience => {
    const matchesSearch = !searchTerm || new RegExp(searchTerm, 'i').test(experience.title);
    const matchesCategory = !category || experience.category === category;
    const matchesDestination = !destination || experience.destination === destination;
    return matchesSearch && matchesCategory && matchesDestination;
  });
}
```

### 9. `app/page.tsx` (Home Page)

```tsx
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Users, Star, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { experiences, categories } from "@/data/experiences";
import { ExperienceCard } from "@/components/experience-card";

const categoryImages: Record<string, string> = {
  Adventure: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
  Culture: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80",
  Food: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
  Wellness: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
  Nature: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80"
};

export default function HomePage() {
  const featuredExperiences = experiences.slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
            alt="Mountain landscape"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="italic">Discover</span> Your Next
            <br />
            <span className="text-accent">Adventure</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed">
            Curated travel experiences that transform ordinary trips into extraordinary journeys.
            From cultural immersions to thrilling adventures.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/experiences">
              <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90">
                Explore Experiences
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="#categories">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white text-white hover:bg-white/10">
                Browse Categories
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Compass, value: "100+", label: "Experiences" },
              { icon: Users, value: "50K+", label: "Happy Travelers" },
              { icon: Star, value: "4.8", label: "Average Rating" },
              { icon: Shield, value: "100%", label: "Secure Booking" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <stat.icon className="h-8 w-8 mx-auto mb-2 opacity-80" />
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold mb-4">
              Explore by <span className="italic text-primary">Category</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Whether you seek adventure, culture, culinary delights, wellness, or natural wonders,
              we have the perfect experience waiting for you.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((category) => (
              <Link
                key={category}
                href={`/experiences?category=${category}`}
                className="group"
              >
                <Card className="overflow-hidden h-48 relative">
                  <Image
                    src={categoryImages[category]}
                    alt={category}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <CardContent className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-semibold text-lg">{category}</h3>
                    <p className="text-sm text-white/80">
                      {experiences.filter(e => e.category === category).length} experiences
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Experiences */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-serif text-4xl font-bold mb-4">
                Featured <span className="italic text-primary">Experiences</span>
              </h2>
              <p className="text-muted-foreground max-w-xl">
                Hand-picked journeys that showcase the best of what the world has to offer.
              </p>
            </div>
            <Link href="/experiences" className="hidden md:block">
              <Button variant="outline">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredExperiences.map((experience) => (
              <ExperienceCard key={experience.id} experience={experience} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/experiences">
              <Button variant="outline">
                View All Experiences
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
            Join thousands of travelers who have discovered extraordinary experiences around the world.
          </p>
          <Link href="/experiences">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Browse All Experiences
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
```

### 10. `app/experiences/page.tsx` (Experiences Listing)

```tsx
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { Search, SlidersHorizontal, X, MapPin, Grid3X3, List } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ExperienceCard } from "@/components/experience-card";
import { experiences, categories, destinations, filterExperiences } from "@/data/experiences";

function ExperiencesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [selectedDestination, setSelectedDestination] = useState(searchParams.get("destination") || "");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set("search", searchTerm);
    if (selectedCategory) params.set("category", selectedCategory);
    if (selectedDestination) params.set("destination", selectedDestination);
    
    const newUrl = params.toString() ? `?${params.toString()}` : "/experiences";
    router.replace(newUrl, { scroll: false });
  }, [searchTerm, selectedCategory, selectedDestination, router]);

  const filteredExperiences = filterExperiences(
    searchTerm || undefined,
    selectedCategory || undefined,
    selectedDestination || undefined
  );

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setSelectedDestination("");
  };

  const hasActiveFilters = searchTerm || selectedCategory || selectedDestination;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary/5 border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-serif text-4xl font-bold mb-2">
            Explore <span className="italic text-primary">Experiences</span>
          </h1>
          <p className="text-muted-foreground">
            Discover {experiences.length} unique travel experiences around the world
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="flex flex-col gap-4 mb-8">
          {/* Search Bar */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search experiences..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              className="md:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </div>

          {/* Desktop Filters */}
          <div className={`flex flex-wrap gap-4 ${showFilters ? 'flex' : 'hidden md:flex'}`}>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedDestination} onValueChange={setSelectedDestination}>
              <SelectTrigger className="w-full md:w-64">
                <MapPin className="h-4 w-4 mr-2" />
                <SelectValue placeholder="All Destinations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Destinations</SelectItem>
                {destinations.map((destination) => (
                  <SelectItem key={destination} value={destination}>
                    {destination}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {hasActiveFilters && (
              <Button variant="ghost" onClick={clearFilters} className="text-muted-foreground">
                <X className="h-4 w-4 mr-1" />
                Clear filters
              </Button>
            )}

            <div className="ml-auto hidden md:flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "secondary" : "ghost"}
                size="icon"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "secondary" : "ghost"}
                size="icon"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Active Filters Badges */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2">
              {searchTerm && (
                <Badge variant="secondary" className="gap-1">
                  Search: {searchTerm}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => setSearchTerm("")}
                  />
                </Badge>
              )}
              {selectedCategory && selectedCategory !== "all" && (
                <Badge variant="secondary" className="gap-1">
                  {selectedCategory}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => setSelectedCategory("")}
                  />
                </Badge>
              )}
              {selectedDestination && selectedDestination !== "all" && (
                <Badge variant="secondary" className="gap-1">
                  {selectedDestination}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => setSelectedDestination("")}
                  />
                </Badge>
              )}
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6 text-sm text-muted-foreground">
          Showing {filteredExperiences.length} of {experiences.length} experiences
        </div>

        {/* Results */}
        {filteredExperiences.length > 0 ? (
          <div
            className={
              viewMode === "grid"
                ? "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                : "flex flex-col gap-4"
            }
          >
            {filteredExperiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                variant={viewMode === "list" ? "horizontal" : "default"}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">No experiences found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or filters to find what you&apos;re looking for.
            </p>
            <Button onClick={clearFilters}>Clear all filters</Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExperiencesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    }>
      <ExperiencesContent />
    </Suspense>
  );
}
```

### 11. `app/experiences/[id]/page.tsx` (Experience Detail)

```tsx
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  Users,
  MapPin,
  Star,
  Check,
  X,
  Calendar,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getExperienceById, experiences } from "@/data/experiences";
import { ExperienceCard } from "@/components/experience-card";
import { FavoriteButton } from "./favorite-button";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return experiences.map((experience) => ({
    id: experience.id.toString(),
  }));
}

export default async function ExperienceDetailPage({ params }: PageProps) {
  const { id } = await params;
  const experience = getExperienceById(parseInt(id));

  if (!experience) {
    notFound();
  }

  const relatedExperiences = experiences
    .filter(
      (e) => e.category === experience.category && e.id !== experience.id
    )
    .slice(0, 3);

  const categoryColors: Record<string, string> = {
    Adventure: "bg-orange-100 text-orange-800",
    Culture: "bg-purple-100 text-purple-800",
    Food: "bg-red-100 text-red-800",
    Wellness: "bg-green-100 text-green-800",
    Nature: "bg-emerald-100 text-emerald-800",
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-4">
        <Link href="/experiences">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Experiences
          </Button>
        </Link>
      </div>

      {/* Hero Image */}
      <div className="relative h-[40vh] md:h-[50vh] w-full">
        <Image
          src={experience.imageUrl}
          alt={experience.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-6 left-0 right-0 container mx-auto px-4">
          <Badge className={categoryColors[experience.category]}>
            {experience.category}
          </Badge>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title & Quick Info */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
                  {experience.title}
                </h1>
                <div className="flex gap-2 shrink-0">
                  <FavoriteButton experienceId={experience.id} />
                  <Button variant="outline" size="icon">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>{experience.destination}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium text-foreground">
                    {experience.rating}
                  </span>
                  <span className="text-sm">(128 reviews)</span>
                </div>
                {experience.duration && (
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{experience.duration}</span>
                  </div>
                )}
                {experience.groupSize && (
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{experience.groupSize}</span>
                  </div>
                )}
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="font-semibold text-xl mb-4">About This Experience</h2>
              <p className="text-muted-foreground leading-relaxed">
                {experience.description}
              </p>
            </div>

            {/* Highlights */}
            {experience.highlights && experience.highlights.length > 0 && (
              <div>
                <h2 className="font-semibold text-xl mb-4">Highlights</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {experience.highlights.map((highlight, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg"
                    >
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* What's Included */}
            <div className="grid md:grid-cols-2 gap-6">
              {experience.included && experience.included.length > 0 && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Check className="h-5 w-5 text-green-600" />
                      What&apos;s Included
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {experience.included.map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-green-600 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {experience.notIncluded && experience.notIncluded.length > 0 && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <X className="h-5 w-5 text-red-500" />
                      Not Included
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {experience.notIncluded.map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <X className="h-4 w-4 text-red-500 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-baseline justify-between mb-6">
                  <div>
                    <span className="text-3xl font-bold text-primary">
                      ${experience.price}
                    </span>
                    <span className="text-muted-foreground"> / person</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{experience.rating}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">Select Date</div>
                        <div className="text-muted-foreground">
                          Choose your preferred date
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 text-sm">
                      <Users className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">Number of Guests</div>
                        <div className="text-muted-foreground">2 adults</div>
                      </div>
                    </div>
                  </div>
                </div>

                <Button className="w-full mb-3" size="lg">
                  Book Now
                </Button>
                <Button variant="outline" className="w-full" size="lg">
                  Contact Host
                </Button>

                <p className="text-xs text-center text-muted-foreground mt-4">
                  Free cancellation up to 24 hours before the experience
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Experiences */}
        {relatedExperiences.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl font-bold mb-6">
              Similar <span className="italic text-primary">Experiences</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedExperiences.map((exp) => (
                <ExperienceCard key={exp.id} experience={exp} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
```

### 12. `app/experiences/[id]/favorite-button.tsx`

```tsx
"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/context/favorites-context";

export function FavoriteButton({ experienceId }: { experienceId: number }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(experienceId);

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => toggleFavorite(experienceId)}
    >
      <Heart
        className={`h-4 w-4 transition-colors ${
          favorite ? "fill-red-500 text-red-500" : ""
        }`}
      />
    </Button>
  );
}
```

### 13. `app/favorites/page.tsx`

```tsx
"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExperienceCard } from "@/components/experience-card";
import { useFavorites } from "@/context/favorites-context";
import { experiences } from "@/data/experiences";

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const favoriteExperiences = experiences.filter((e) =>
    favorites.includes(e.id)
  );

  const totalValue = favoriteExperiences.reduce((sum, e) => sum + e.price, 0);
  const uniqueDestinations = new Set(favoriteExperiences.map((e) => e.destination)).size;
  const uniqueCategories = new Set(favoriteExperiences.map((e) => e.category)).size;

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary/5 border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-serif text-4xl font-bold mb-2">
            Your <span className="italic text-primary">Favorites</span>
          </h1>
          <p className="text-muted-foreground">
            {favorites.length} experience{favorites.length !== 1 ? "s" : ""} saved
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {favoriteExperiences.length > 0 ? (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-muted/30 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">{favorites.length}</div>
                <div className="text-sm text-muted-foreground">Saved</div>
              </div>
              <div className="bg-muted/30 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">{uniqueDestinations}</div>
                <div className="text-sm text-muted-foreground">Destinations</div>
              </div>
              <div className="bg-muted/30 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">{uniqueCategories}</div>
                <div className="text-sm text-muted-foreground">Categories</div>
              </div>
              <div className="bg-muted/30 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">${totalValue}</div>
                <div className="text-sm text-muted-foreground">Total Value</div>
              </div>
            </div>

            {/* Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favoriteExperiences.map((experience) => (
                <ExperienceCard key={experience.id} experience={experience} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
              <Heart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">No favorites yet</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Start exploring and save experiences you love by clicking the heart icon.
            </p>
            <Link href="/experiences">
              <Button>
                Explore Experiences
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
```

### 14. `app/profile/page.tsx`

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  User,
  MapPin,
  Calendar,
  Heart,
  Star,
  Settings,
  Bell,
  CreditCard,
  Shield,
  LogOut,
  ChevronRight,
  Award,
  Globe,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useFavorites } from "@/context/favorites-context";
import { experiences } from "@/data/experiences";

const mockUser = {
  name: "Sarah Anderson",
  email: "sarah.anderson@example.com",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  location: "San Francisco, CA",
  memberSince: "January 2023",
  bio: "Adventure seeker and culture enthusiast. Always planning the next journey.",
  tripsCompleted: 12,
  countriesVisited: 18,
  reviewsWritten: 8,
};

const recentActivity = [
  { action: "Booked", experience: "Sunrise Hot Air Balloon Over Cappadocia", date: "2 days ago" },
  { action: "Reviewed", experience: "Traditional Sushi Making Class in Tokyo", date: "1 week ago" },
  { action: "Saved", experience: "Northern Lights Chase in Iceland", date: "2 weeks ago" },
];

const menuItems = [
  { icon: Settings, label: "Account Settings", href: "#" },
  { icon: Bell, label: "Notifications", href: "#" },
  { icon: CreditCard, label: "Payment Methods", href: "#" },
  { icon: Shield, label: "Privacy & Security", href: "#" },
];

export default function ProfilePage() {
  const { favorites } = useFavorites();
  const favoriteExperiences = experiences.filter((e) => favorites.includes(e.id));
  const uniqueCategories = [...new Set(favoriteExperiences.map((e) => e.category))];

  return (
    <div className="min-h-screen bg-background">
      {/* Profile Header */}
      <div className="bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <Avatar className="h-32 w-32 border-4 border-background shadow-lg">
              <AvatarImage src={mockUser.avatar} alt={mockUser.name} />
              <AvatarFallback className="text-3xl">
                {mockUser.name.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>

            <div className="text-center md:text-left flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                <h1 className="text-3xl font-bold">{mockUser.name}</h1>
                <Badge variant="secondary" className="w-fit mx-auto md:mx-0">
                  <Award className="h-3 w-3 mr-1" />
                  Explorer
                </Badge>
              </div>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {mockUser.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Member since {mockUser.memberSince}
                </span>
              </div>
              <p className="text-muted-foreground max-w-lg">{mockUser.bio}</p>
            </div>

            <Button variant="outline">Edit Profile</Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Stats & Quick Actions */}
          <div className="space-y-6">
            {/* Travel Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Travel Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary">
                      {mockUser.tripsCompleted}
                    </div>
                    <div className="text-xs text-muted-foreground">Trips</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">
                      {mockUser.countriesVisited}
                    </div>
                    <div className="text-xs text-muted-foreground">Countries</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">
                      {mockUser.reviewsWritten}
                    </div>
                    <div className="text-xs text-muted-foreground">Reviews</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Favorites Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-500" />
                    Favorites
                  </span>
                  <Link href="/favorites">
                    <Button variant="ghost" size="sm">
                      View All
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-4">
                  <div className="text-4xl font-bold text-primary mb-2">
                    {favorites.length}
                  </div>
                  <div className="text-sm text-muted-foreground mb-4">
                    Saved experiences
                  </div>
                  {uniqueCategories.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-2">
                      {uniqueCategories.map((category) => (
                        <Badge key={category} variant="secondary">
                          {category}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Account Menu */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Account</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {menuItems.map((item, index) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 px-6 py-3 hover:bg-muted transition-colors ${
                      index !== menuItems.length - 1 ? "border-b" : ""
                    }`}
                  >
                    <item.icon className="h-5 w-5 text-muted-foreground" />
                    <span className="flex-1">{item.label}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </Link>
                ))}
                <Separator />
                <button className="flex items-center gap-3 px-6 py-3 w-full text-left text-red-500 hover:bg-muted transition-colors">
                  <LogOut className="h-5 w-5" />
                  <span>Sign Out</span>
                </button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Activity & Achievements */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg"
                    >
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        {activity.action === "Booked" && (
                          <Calendar className="h-5 w-5 text-primary" />
                        )}
                        {activity.action === "Reviewed" && (
                          <Star className="h-5 w-5 text-primary" />
                        )}
                        {activity.action === "Saved" && (
                          <Heart className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">
                          {activity.action} {activity.experience}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {activity.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    {
                      icon: Globe,
                      title: "World Explorer",
                      description: "Visited 10+ countries",
                      earned: true,
                    },
                    {
                      icon: Star,
                      title: "Top Reviewer",
                      description: "Written 5+ helpful reviews",
                      earned: true,
                    },
                    {
                      icon: Compass,
                      title: "Early Bird",
                      description: "Booked a sunrise experience",
                      earned: true,
                    },
                    {
                      icon: Heart,
                      title: "Curator",
                      description: "Saved 25+ experiences",
                      earned: favorites.length >= 25,
                    },
                  ].map((achievement, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-4 p-4 rounded-lg border ${
                        achievement.earned
                          ? "bg-primary/5 border-primary/20"
                          : "bg-muted/30 border-muted opacity-60"
                      }`}
                    >
                      <div
                        className={`h-12 w-12 rounded-full flex items-center justify-center ${
                          achievement.earned
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <achievement.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="font-semibold">{achievement.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {achievement.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Link href="/experiences">
                <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Compass className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Explore More</div>
                      <div className="text-sm text-muted-foreground">
                        Discover new experiences
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/favorites">
                <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center">
                      <Heart className="h-6 w-6 text-red-500" />
                    </div>
                    <div>
                      <div className="font-semibold">View Favorites</div>
                      <div className="text-sm text-muted-foreground">
                        {favorites.length} saved experiences
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### 15. Add shadcn Select Component

Run the following command to add the Select component:

```bash
pnpm dlx shadcn@latest add select
```

## Features Summary

### Pages
- **/** (Home): Hero section with CTA, category grid, featured experiences, stats
- **/experiences**: Full listing with search bar, category & destination filters, URL query params, grid/list view toggle
- **/experiences/[id]**: Full details with highlights, included/not included, booking card, related experiences
- **/favorites**: Saved experiences with stats summary
- **/profile**: Mock user profile with travel stats, achievements, recent activity

### Key Features
- **Search**: Case-insensitive regex matching on experience titles
- **Filters**: Category and destination dropdowns that stack with search
- **URL Sync**: All filters persist in URL query parameters
- **Favorites**: Heart icon toggles favorites (stored in React context)
- **Responsive**: Mobile-first design with adaptive layouts
- **100 Experiences**: Diverse dataset across 5 categories

### Design
- Elegant green/teal primary color with warm accents
- Playfair Display serif headings with Inter body text
- Clean card-based layouts inspired by travel sites
- Smooth transitions and hover effects