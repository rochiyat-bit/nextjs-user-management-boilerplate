import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Zap, Shield, Smartphone } from "lucide-react";

export default function HomePage() {
  const features = [
    {
      icon: Zap,
      title: "Fast & Modern",
      description: "Built with Next.js 14 and React 18 for optimal performance",
    },
    {
      icon: Shield,
      title: "Secure Authentication",
      description: "Complete auth system with protected routes and token management",
    },
    {
      icon: CheckCircle2,
      title: "Type-Safe",
      description: "Fully typed with TypeScript and Zod validation",
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Beautiful UI with Tailwind CSS and shadcn/ui components",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="container flex flex-col items-center justify-center gap-8 py-24 md:py-32">
        <div className="flex max-w-[980px] flex-col items-center gap-4 text-center">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tighter md:text-6xl lg:text-7xl">
            Next.js 14 Boilerplate
          </h1>
          <p className="max-w-[700px] text-lg text-muted-foreground sm:text-xl">
            A production-ready starter template with authentication, user management, and modern
            tech stack. Start building your next project today.
          </p>
          <div className="flex gap-4">
            <Link href="/login">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="border-t bg-muted/50">
        <div className="container py-16">
          <h2 className="mb-8 text-center text-3xl font-bold">Built With</h2>
          <div className="flex flex-wrap justify-center gap-8 text-muted-foreground">
            <div className="text-center">
              <div className="mb-2 text-lg font-semibold">Next.js 14</div>
              <div className="text-sm">App Router</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-lg font-semibold">TypeScript</div>
              <div className="text-sm">Strict Mode</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-lg font-semibold">Tailwind CSS</div>
              <div className="text-sm">Utility-First</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-lg font-semibold">shadcn/ui</div>
              <div className="text-sm">Components</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-lg font-semibold">React Query</div>
              <div className="text-sm">Data Fetching</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-lg font-semibold">Zustand</div>
              <div className="text-sm">State Management</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="container flex h-16 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Built with ❤️ using Next.js and shadcn/ui
          </p>
        </div>
      </footer>
    </div>
  );
}
