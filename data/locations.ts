import type { StaticImageData } from "next/image";

import canadaIllustration from "@/assets/shared/desktop/illustration-canada.svg";
import australiaIllustration from "@/assets/shared/desktop/illustration-australia.svg";
import ukIllustration from "@/assets/shared/desktop/illustration-united-kingdom.svg";

import canadaMapDesktop from "@/assets/locations/desktop/image-map-canada.png";
import canadaMapTablet from "@/assets/locations/tablet/image-map-canada.png";
import australiaMapDesktop from "@/assets/locations/desktop/image-map-australia.png";
import australiaMapTablet from "@/assets/locations/tablet/image-map-australia.png";
import ukMapDesktop from "@/assets/locations/desktop/image-map-united-kingdom.png";
import ukMapTablet from "@/assets/locations/tablet/image-map-uk.png";

export type LocationId = "canada" | "australia" | "united-kingdom";

export type Location = {
  id: LocationId;
  country: string;
  office: string;
  address: [street: string, city: string];
  phone: string;
  tel: `+${string}`;
  email: string;
  illustration: StaticImageData;
  map: { tablet: StaticImageData; desktop: StaticImageData };
};

export const locations: Location[] = [
  {
    id: "canada",
    country: "Canada",
    office: "Designo Central Office",
    address: ["3886 Wellington Street", "Toronto, Ontario M9C 3J5"],
    phone: "+1 253-863-8967",
    tel: "+12538638967",
    email: "contact@designo.co",
    illustration: canadaIllustration,
    map: { tablet: canadaMapTablet, desktop: canadaMapDesktop },
  },
  {
    id: "australia",
    country: "Australia",
    office: "Designo AU Office",
    address: ["19 Balonne Street", "New South Wales 2443"],
    phone: "(02) 6720 9092",
    tel: "+61267209092",
    email: "contact@designo.au",
    illustration: australiaIllustration,
    map: { tablet: australiaMapTablet, desktop: australiaMapDesktop },
  },
  {
    id: "united-kingdom",
    country: "United Kingdom",
    office: "Designo UK Office",
    address: ["13 Colorado Way", "Rhyd-y-fro SA8 9GA"],
    phone: "078 3115 1400",
    tel: "+447831151400",
    email: "contact@designo.uk",
    illustration: ukIllustration,
    map: { tablet: ukMapTablet, desktop: ukMapDesktop },
  },
];

export const centralOffice = locations[0];
