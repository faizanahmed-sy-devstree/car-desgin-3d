import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, User } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const navLinks = [
    { href: "/", label: "Configurator" },
    { href: "/dashboard", label: "Dashboard" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shrink-0">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6"><rect width="256" height="256" fill="none"></rect><path d="M128,24a104,104,0,0,0,0,208c57.4,0,104-46.6,104-104S185.4,24,128,24Zm29.3,77.3-48,32A.9.9,0,0,1,108,133a.9.9,0,0,1-.5-.1,1,1,0,0,1-.5-.9V101a1,1,0,0,1,1.5-.9l48,32a1,1,0,0,1,0,1.8Z" fill="currentColor"></path></svg>
            <span className="font-bold font-headline">ModVision</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
            <Link href="/" className="mr-6 flex items-center space-x-2 mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6"><rect width="256" height="256" fill="none"></rect><path d="M128,24a104,104,0,0,0,0,208c57.4,0,104-46.6,104-104S185.4,24,128,24Zm29.3,77.3-48,32A.9.9,0,0,1,108,133a.9.9,0,0,1-.5-.1,1,1,0,0,1-.5-.9V101a1,1,0,0,1,1.5-.9l48,32a1,1,0,0,1,0,1.8Z" fill="currentColor"></path></svg>
              <span className="font-bold font-headline">ModVision</span>
            </Link>
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition-colors hover:text-foreground/80 text-foreground/80 text-lg"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
            <Link href="/login">
                <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/login">
                <Button>Sign Up</Button>
            </Link>
        </div>
      </div>
    </header>
  );
}
