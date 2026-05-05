"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/context/favorites-context";

export function FavoriteButton({ experienceId }: { experienceId: number }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(experienceId);

  return (
    <Button variant="outline" size="icon" onClick={() => toggleFavorite(experienceId)}>
      <Heart className={`h-4 w-4 transition-colors ${favorite ? "fill-red-500 text-red-500" : ""}`} />
    </Button>
  );
}
