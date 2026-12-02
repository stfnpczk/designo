export type NavItem = {
  label: string;
  href: "/about" | "/locations" | "/contact";
};

export const navigation: NavItem[] = [
  { label: "Our company", href: "/about" },
  { label: "Locations", href: "/locations" },
  { label: "Contact", href: "/contact" },
];
