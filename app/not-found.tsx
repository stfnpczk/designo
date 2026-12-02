import type { Metadata } from "next";

import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center md:py-30 lg:py-40">
      <h1 className="text-h1-mobile text-peach md:text-h1">Page not found</h1>
      <p className="mx-auto mt-6 max-w-hero-text">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Button href="/" className="mt-10">
        Back to home
      </Button>
    </div>
  );
}
