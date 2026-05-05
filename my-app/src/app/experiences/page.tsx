"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X, MapPin, Grid3X3, List } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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

  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set("search", searchTerm);
    if (selectedCategory) params.set("category", selectedCategory);
    if (selectedDestination) params.set("destination", selectedDestination);

    const url = params.toString() ? `?${params.toString()}` : "/experiences";
    router.replace(url, { scroll: false });
  }, [searchTerm, selectedCategory, selectedDestination, router]);

  const filteredExperiences = filterExperiences(
    searchTerm || undefined,
    selectedCategory || undefined,
    selectedDestination || undefined,
  );

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setSelectedDestination("");
  };

  const hasActiveFilters = Boolean(searchTerm || selectedCategory || selectedDestination);

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-primary/5">
        <div className="container mx-auto px-4 py-8">
          <h1 className="mb-2 font-serif text-4xl font-bold">
            Explore <span className="italic text-primary">Experiences</span>
          </h1>
          <p className="text-muted-foreground">
            Discover {experiences.length} unique travel experiences around the world
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-col gap-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search experiences..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              className="md:hidden"
              onClick={() => setShowFilters((previous) => !previous)}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </div>

          <div className={`flex flex-wrap gap-4 ${showFilters ? "flex" : "hidden md:flex"}`}>
            <Select
              value={selectedCategory || "all"}
              onValueChange={(value) => setSelectedCategory(value === "all" ? "" : value)}
            >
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

            <Select
              value={selectedDestination || "all"}
              onValueChange={(value) => setSelectedDestination(value === "all" ? "" : value)}
            >
              <SelectTrigger className="w-full md:w-64">
                <MapPin className="mr-2 h-4 w-4" />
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
                <X className="mr-1 h-4 w-4" />
                Clear filters
              </Button>
            )}

            <div className="ml-auto hidden items-center gap-2 md:flex">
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

          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2">
              {searchTerm && (
                <Badge variant="secondary" className="gap-1">
                  Search: {searchTerm}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchTerm("")} />
                </Badge>
              )}
              {selectedCategory && (
                <Badge variant="secondary" className="gap-1">
                  {selectedCategory}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedCategory("")} />
                </Badge>
              )}
              {selectedDestination && (
                <Badge variant="secondary" className="gap-1">
                  {selectedDestination}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedDestination("")} />
                </Badge>
              )}
            </div>
          )}
        </div>

        <div className="mb-6 text-sm text-muted-foreground">
          Showing {filteredExperiences.length} of {experiences.length} experiences
        </div>

        {filteredExperiences.length > 0 ? (
          <div
            className={
              viewMode === "grid"
                ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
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
          <div className="py-16 text-center">
            <div className="mb-4 text-6xl">🔍</div>
            <h3 className="mb-2 text-xl font-semibold">No experiences found</h3>
            <p className="mb-4 text-muted-foreground">
              Try adjusting your search or filters to find what you are looking for.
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
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background">
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-primary" />
        </div>
      }
    >
      <ExperiencesContent />
    </Suspense>
  );
}
