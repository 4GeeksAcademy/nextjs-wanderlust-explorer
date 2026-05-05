"use client";

import Link from "next/link";
import {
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
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",
  location: "San Francisco, CA",
  memberSince: "January 2023",
  bio: "Adventure seeker and culture enthusiast. Always planning the next journey.",
  tripsCompleted: 12,
  countriesVisited: 18,
  reviewsWritten: 8,
};

const recentActivity = [
  { action: "Booked", experience: "Sunrise Hot Air Balloon Over Cappadocia", date: "2 days ago" },
  { action: "Reviewed", experience: "Traditional Sushi Making Class", date: "1 week ago" },
  { action: "Saved", experience: "Northern Lights Chase", date: "2 weeks ago" },
];

const menuItems = [
  { icon: Settings, label: "Account Settings", href: "#" },
  { icon: Bell, label: "Notifications", href: "#" },
  { icon: CreditCard, label: "Payment Methods", href: "#" },
  { icon: Shield, label: "Privacy and Security", href: "#" },
];

export default function ProfilePage() {
  const { favorites } = useFavorites();
  const favoriteExperiences = experiences.filter((experience) => favorites.includes(experience.id));
  const uniqueCategories = [...new Set(favoriteExperiences.map((experience) => experience.category))];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            <Avatar className="h-32 w-32 border-4 border-background shadow-lg">
              <AvatarImage src={mockUser.avatar} alt={mockUser.name} />
              <AvatarFallback className="text-3xl">
                {mockUser.name
                  .split(" ")
                  .map((name) => name[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 text-center md:text-left">
              <div className="mb-2 flex flex-col gap-2 md:flex-row md:items-center">
                <h1 className="text-3xl font-bold">{mockUser.name}</h1>
                <Badge variant="secondary" className="mx-auto w-fit md:mx-0">
                  <Award className="mr-1 h-3 w-3" />
                  Explorer
                </Badge>
              </div>
              <div className="mb-4 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground md:justify-start">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {mockUser.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Member since {mockUser.memberSince}
                </span>
              </div>
              <p className="max-w-lg text-muted-foreground">{mockUser.bio}</p>
            </div>

            <Button variant="outline">Edit Profile</Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Travel Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary">{mockUser.tripsCompleted}</div>
                    <div className="text-xs text-muted-foreground">Trips</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">{mockUser.countriesVisited}</div>
                    <div className="text-xs text-muted-foreground">Countries</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">{mockUser.reviewsWritten}</div>
                    <div className="text-xs text-muted-foreground">Reviews</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-lg">
                  <span className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-500" />
                    Favorites
                  </span>
                  <Link href="/favorites">
                    <Button variant="ghost" size="sm">
                      View All
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="py-4 text-center">
                  <div className="mb-2 text-4xl font-bold text-primary">{favorites.length}</div>
                  <div className="mb-4 text-sm text-muted-foreground">Saved experiences</div>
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

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Account</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {menuItems.map((item, index) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 px-6 py-3 transition-colors hover:bg-muted ${
                      index !== menuItems.length - 1 ? "border-b" : ""
                    }`}
                  >
                    <item.icon className="h-5 w-5 text-muted-foreground" />
                    <span className="flex-1">{item.label}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </Link>
                ))}
                <Separator />
                <button
                  type="button"
                  className="flex w-full items-center gap-3 px-6 py-3 text-left text-red-500 transition-colors hover:bg-muted"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Sign Out</span>
                </button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6 lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={`${activity.action}-${activity.experience}`} className="flex items-start gap-4 rounded-lg bg-muted/30 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        {activity.action === "Booked" && <Calendar className="h-5 w-5 text-primary" />}
                        {activity.action === "Reviewed" && <Star className="h-5 w-5 text-primary" />}
                        {activity.action === "Saved" && <Heart className="h-5 w-5 text-primary" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">
                          {activity.action} {activity.experience}
                        </p>
                        <p className="text-sm text-muted-foreground">{activity.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      icon: Globe,
                      title: "World Explorer",
                      description: "Visited 10 plus countries",
                      earned: true,
                    },
                    {
                      icon: Star,
                      title: "Top Reviewer",
                      description: "Written 5 plus helpful reviews",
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
                      description: "Saved 25 plus experiences",
                      earned: favorites.length >= 25,
                    },
                  ].map((achievement) => (
                    <div
                      key={achievement.title}
                      className={`flex items-center gap-4 rounded-lg border p-4 ${
                        achievement.earned
                          ? "border-primary/20 bg-primary/5"
                          : "border-muted bg-muted/30 opacity-60"
                      }`}
                    >
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full ${
                          achievement.earned
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <achievement.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="font-semibold">{achievement.title}</div>
                        <div className="text-sm text-muted-foreground">{achievement.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/experiences">
                <Card className="h-full cursor-pointer transition-shadow hover:shadow-md">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Compass className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Explore More</div>
                      <div className="text-sm text-muted-foreground">Discover new experiences</div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/favorites">
                <Card className="h-full cursor-pointer transition-shadow hover:shadow-md">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                      <Heart className="h-6 w-6 text-red-500" />
                    </div>
                    <div>
                      <div className="font-semibold">View Favorites</div>
                      <div className="text-sm text-muted-foreground">{favorites.length} saved experiences</div>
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
