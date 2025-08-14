"use client";

import { Github, Youtube, Linkedin } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M19.54 0c1.356 0 2.46 1.104 2.46 2.472v21.528l-2.58-2.28-1.452-1.344-1.536-1.428.636 2.22h-13.74c-1.356 0-2.46-1.104-2.46-2.472v-16.224c0-1.368 1.104-2.472 2.46-2.472h16.224zm-4.632 14.472c0 .828-.672 1.5-1.5 1.5s-1.5-.672-1.5-1.5v-1.5h-1.488v1.5c0 .828-.672 1.5-1.5 1.5s-1.5-.672-1.5-1.5v-3.528c0-.828.672-1.5 1.5-1.5s1.5.672 1.5 1.5v1.5h1.488v-1.5c0-.828.672-1.5 1.5-1.5s1.5.672 1.5 1.5v3.528z" />
    </svg>
  );
  

export default function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between">
        <p className="text-sm text-muted-foreground mb-4 sm:mb-0">
          © {new Date().getFullYear()} CookieFarmer. All rights reserved.
        </p>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="Discord">
              <DiscordIcon className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="YouTube">
              <Youtube className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="#" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </footer>
  );
}
