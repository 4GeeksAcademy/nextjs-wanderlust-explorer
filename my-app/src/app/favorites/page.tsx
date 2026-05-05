"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExperienceCard } from "@/components/experience-card";
import { useFavorites } from "@/context/favorites-context";
import { experiences } from "@/data/experiences";

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const favoriteExperiences = experiences.filter((experience) => favorites.includes(experience.id));

  const totalValue = favoriteExperiences.reduce((sum, experience) => sum + experience.price, 0);
  const uniqueDestinations = new Set(favoriteExperiences.map((experience) => experience.destination)).size;
  const uniqueCategories = new Set(favoriteExperiences.map((experience) => experience.category)).size;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-primary/5">
        <div className="container mx-auto px-4 py-8">
          <h1 className="mb-2 font-serif text-4xl font-bold">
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
            <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              <div className="rounded-lg bg-muted/30 p-4 text-center">
                <div className="text-2xl font-bold text-primary">{favorites.length}</div>
                <div className="text-sm text-muted-foreground">Saved</div>
              </div>
              <div className="rounded-lg bg-muted/30 p-4 text-center">
                <div className="text-2xl font-bold text-primary">{uniqueDestinations}</div>
                <div className="text-sm text-muted-foreground">Destinations</div>
              </div>
              <div className="rounded-lg bg-muted/30 p-4 text-center">
                <div className="text-2xl font-bold text-primary">{uniqueCategories}</div>
                <div className="text-sm text-muted-foreground">Categories</div>
              </div>
              <div className="rounded-lg bg-muted/30 p-4 text-center">
                <div className="text-2xl font-bold text-primary">${totalValue}</div>
                <div className="text-sm text-muted-foreground">Total Value</div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {favoriteExperiences.map((experience) => (
                <ExperienceCard key={experience.id} experience={experience} />
              ))}
            </div>
          </>
        ) : (
          <div className="py-20 text-center">
            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <Heart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="mb-2 text-2xl font-semibold">No favorites yet</h2>
            <p className="mx-auto mb-6 max-w-md text-muted-foreground">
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
