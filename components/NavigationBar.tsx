"use client";

import { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { IoMdArrowDroprightCircle } from "react-icons/io";

const navLinks = [
  { label: "Work", badge: "40" },
  { label: "Service", badge: "4" },
  { label: "Experience", badge: "9y+" },
  { label: "Contact", badge: null },
];

export default function NavigationBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="mx-auto flex h-16  items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Left: Availability pill */}
        <div className="flex items-center gap-2 rounded-full shadow bg-background px-3 py-1.5 text-md font-medium select-none">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          <span className="hidden sm:inline">Available for New Project</span>
          <span className="sm:hidden">Available</span>
        </div>

        {/* Center: Desktop nav using NavigationMenu */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {navLinks.map(({ label }) => (
              <NavigationMenuItem key={label}>
                <NavigationMenuLink
                  href="#"
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "rounded-full bg-transparent gap-1 hover:bg-accent"
                  )}
                >
                  {label}
                  
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right: CTA (desktop) + Hamburger (mobile) */}
        <div className="flex items-center gap-2">
          <Button
            asChild
            size="lg"
            className="hidden md:flex rounded-md gap-1.5 bg-black px-4 py-3 text-background hover:bg-foreground/90"
          >
            <a href="#">
              Let&apos;s Talk
              <span className="text-sm"><IoMdArrowDroprightCircle className="text-md"/></span>
            </a>
          </Button>

          {/* Mobile sheet */}
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 pt-12">
                <nav className="flex flex-col gap-1">
                  {navLinks.map(({ label}) => (
                    <a
                      key={label}
                      href="#"
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      {label}
                      
                    </a>
                  ))}
                  <div className="m-4 ">
                    <Button
                      asChild
                      className="w-full mx-auto justify-center rounded-full gap-2  bg-black  hover:bg-foreground/90"
                      onClick={() => setOpen(false)}
                    >
                      <a href="#">
                        Let&apos;s Talk  <span className="text-sm"><IoMdArrowDroprightCircle /></span>
                      </a>
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

      </div>
    </header>
  );
}