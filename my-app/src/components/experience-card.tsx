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

export function ExperienceCard({ experience, variant = "default" }: ExperienceCardProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(experience.id);

  const categoryColors: Record<string, string> = {
    Adventure: "bg-orange-100 text-orange-800 hover:bg-orange-100",
    Culture: "bg-violet-100 text-violet-800 hover:bg-violet-100",
    Food: "bg-red-100 text-red-800 hover:bg-red-100",
    Wellness: "bg-green-100 text-green-800 hover:bg-green-100",
    Nature: "bg-emerald-100 text-emerald-800 hover:bg-emerald-100",
  };

  if (variant === "horizontal") {
    return (
      <Card className="group overflow-hidden transition-all hover:shadow-lg">
        <div className="flex flex-col sm:flex-row">
          <div className="relative aspect-[4/3] shrink-0 sm:aspect-square sm:w-48">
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
              onClick={(event) => {
                event.preventDefault();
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
                <Badge variant="secondary" className={categoryColors[experience.category]}>
                  {experience.category}
                </Badge>
                <div className="flex items-center gap-1 text-sm">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{experience.rating}</span>
                </div>
              </div>
              <Link href={`/experiences/${experience.id}`}>
                <h3 className="mt-2 line-clamp-2 font-semibold leading-tight text-foreground transition-colors hover:text-primary">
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
              <p className="text-lg font-bold text-primary">${experience.price}</p>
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
          onClick={(event) => {
            event.preventDefault();
            toggleFavorite(experience.id);
          }}
        >
          <Heart
            className={`h-5 w-5 transition-colors ${
              favorite ? "fill-red-500 text-red-500" : "text-gray-600"
            }`}
          />
        </Button>
        <Badge variant="secondary" className={`absolute left-3 top-3 ${categoryColors[experience.category]}`}>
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
          <h3 className="line-clamp-2 font-semibold leading-tight text-foreground transition-colors hover:text-primary">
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
