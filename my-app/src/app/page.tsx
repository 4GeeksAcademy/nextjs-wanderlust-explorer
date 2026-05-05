import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Users, Star, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { experiences, categories } from "@/data/experiences";
import { ExperienceCard } from "@/components/experience-card";

const categoryImages: Record<string, string> = {
  Adventure: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
  Culture: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200&q=80",
  Food: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80",
  Wellness: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80",
  Nature: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80",
};

export default function HomePage() {
  const featuredExperiences = experiences.slice(0, 6);

  return (
    <div className="flex flex-col">
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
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
          <h1 className="mb-6 font-serif text-5xl font-bold tracking-tight md:text-7xl">
            <span className="italic">Discover</span> Your Next
            <br />
            <span className="text-accent">Adventure</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">
            Curated travel experiences that transform ordinary trips into extraordinary
            journeys. From cultural immersions to thrilling adventures.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/experiences">
              <Button size="lg" className="bg-primary px-8 py-6 text-lg hover:bg-primary/90">
                Explore Experiences
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="#categories">
              <Button
                size="lg"
                variant="outline"
                className="border-white px-8 py-6 text-lg text-white hover:bg-white/10"
              >
                Browse Categories
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/50 pt-2">
            <div className="h-3 w-1 rounded-full bg-white/50" />
          </div>
        </div>
      </section>

      <section className="bg-primary py-12 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { icon: Compass, value: "100+", label: "Experiences" },
              { icon: Users, value: "50K+", label: "Happy Travelers" },
              { icon: Star, value: "4.8", label: "Average Rating" },
              { icon: Shield, value: "100%", label: "Secure Booking" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="mx-auto mb-2 h-8 w-8 opacity-80" />
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="categories" className="bg-background py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-serif text-4xl font-bold">
              Explore by <span className="italic text-primary">Category</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Whether you seek adventure, culture, culinary delights, wellness, or
              natural wonders, we have the perfect experience waiting for you.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {categories.map((category) => (
              <Link key={category} href={`/experiences?category=${category}`} className="group">
                <Card className="relative h-48 overflow-hidden">
                  <Image
                    src={categoryImages[category]}
                    alt={category}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <CardContent className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="text-lg font-semibold">{category}</h3>
                    <p className="text-sm text-white/80">
                      {experiences.filter((experience) => experience.category === category).length} experiences
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="mb-4 font-serif text-4xl font-bold">
                Featured <span className="italic text-primary">Experiences</span>
              </h2>
              <p className="max-w-xl text-muted-foreground">
                Hand-picked journeys that showcase the best of what the world has to
                offer.
              </p>
            </div>
            <Link href="/experiences" className="hidden md:block">
              <Button variant="outline">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 font-serif text-4xl font-bold">Ready to Start Your Journey?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
            Join thousands of travelers who have discovered extraordinary experiences
            around the world.
          </p>
          <Link href="/experiences">
            <Button size="lg" variant="secondary" className="px-8 text-lg">
              Browse All Experiences
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

