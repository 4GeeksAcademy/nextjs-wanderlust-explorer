import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Users, MapPin, Star, Check, X, Calendar, Share2 } from "lucide-react";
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
  const experience = getExperienceById(Number.parseInt(id, 10));

  if (!experience) {
    notFound();
  }

  const relatedExperiences = experiences
    .filter((candidate) => candidate.category === experience.category && candidate.id !== experience.id)
    .slice(0, 3);

  const categoryColors: Record<string, string> = {
    Adventure: "bg-orange-100 text-orange-800",
    Culture: "bg-violet-100 text-violet-800",
    Food: "bg-red-100 text-red-800",
    Wellness: "bg-green-100 text-green-800",
    Nature: "bg-emerald-100 text-emerald-800",
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-4">
        <Link href="/experiences">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Experiences
          </Button>
        </Link>
      </div>

      <div className="relative h-[40vh] w-full md:h-[50vh]">
        <Image src={experience.imageUrl} alt={experience.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="container absolute bottom-6 left-0 right-0 mx-auto px-4">
          <Badge className={categoryColors[experience.category]}>{experience.category}</Badge>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <div>
              <div className="mb-4 flex items-start justify-between gap-4">
                <h1 className="font-serif text-3xl font-bold leading-tight md:text-4xl">{experience.title}</h1>
                <div className="flex shrink-0 gap-2">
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
                  <span className="font-medium text-foreground">{experience.rating}</span>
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

            <div>
              <h2 className="mb-4 text-xl font-semibold">About This Experience</h2>
              <p className="leading-relaxed text-muted-foreground">{experience.description}</p>
            </div>

            {experience.highlights && experience.highlights.length > 0 && (
              <div>
                <h2 className="mb-4 text-xl font-semibold">Highlights</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {experience.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-3 rounded-lg bg-primary/5 p-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid gap-6 md:grid-cols-2">
              {experience.included && experience.included.length > 0 && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Check className="h-5 w-5 text-green-600" />
                      What is Included
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {experience.included.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 shrink-0 text-green-600" />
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
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <X className="h-5 w-5 text-red-500" />
                      Not Included
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {experience.notIncluded.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <X className="h-4 w-4 shrink-0 text-red-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="mb-6 flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-bold text-primary">${experience.price}</span>
                    <span className="text-muted-foreground"> / person</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{experience.rating}</span>
                  </div>
                </div>

                <div className="mb-6 space-y-4">
                  <div className="rounded-lg border p-4">
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">Select Date</div>
                        <div className="text-muted-foreground">Choose your preferred date</div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border p-4">
                    <div className="flex items-center gap-3 text-sm">
                      <Users className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">Number of Guests</div>
                        <div className="text-muted-foreground">2 adults</div>
                      </div>
                    </div>
                  </div>
                </div>

                <Button className="mb-3 w-full" size="lg">
                  Book Now
                </Button>
                <Button variant="outline" className="w-full" size="lg">
                  Contact Host
                </Button>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Free cancellation up to 24 hours before the experience
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {relatedExperiences.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 font-serif text-2xl font-bold">
              Similar <span className="italic text-primary">Experiences</span>
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedExperiences.map((related) => (
                <ExperienceCard key={related.id} experience={related} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
