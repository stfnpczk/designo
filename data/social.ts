export type SocialPlatform = "facebook" | "youtube" | "twitter" | "pinterest" | "instagram";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  { platform: "facebook", label: "Facebook", href: "https://www.facebook.com" },
  { platform: "youtube", label: "YouTube", href: "https://www.youtube.com" },
  { platform: "twitter", label: "Twitter", href: "https://twitter.com" },
  { platform: "pinterest", label: "Pinterest", href: "https://www.pinterest.com" },
  { platform: "instagram", label: "Instagram", href: "https://www.instagram.com" },
];
