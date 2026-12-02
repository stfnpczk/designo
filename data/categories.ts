import type { StaticImageData } from "next/image";

import type { ResponsiveSources } from "@/lib/images";

import webCardMobile from "@/assets/home/mobile/image-web-design.jpg";
import webCardTablet from "@/assets/home/tablet/image-web-design.jpg";
import webCardDesktop from "@/assets/home/desktop/image-web-design-small.jpg";
import appCardMobile from "@/assets/home/mobile/image-app-design.jpg";
import appCardTablet from "@/assets/home/tablet/image-app-design.jpg";
import appCardDesktop from "@/assets/home/desktop/image-app-design.jpg";
import graphicCardMobile from "@/assets/home/mobile/image-graphic-design.jpg";
import graphicCardTablet from "@/assets/home/tablet/image-graphic-design.jpg";
import graphicCardDesktop from "@/assets/home/desktop/image-graphic-design.jpg";

import express from "@/assets/web-design/desktop/image-express.jpg";
import transfer from "@/assets/web-design/desktop/image-transfer.jpg";
import photon from "@/assets/web-design/desktop/image-photon.jpg";
import builder from "@/assets/web-design/desktop/image-builder.jpg";
import blogr from "@/assets/web-design/desktop/image-blogr.jpg";
import camp from "@/assets/web-design/desktop/image-camp.jpg";

import airfilter from "@/assets/app-design/desktop/image-airfilter.jpg";
import eyecam from "@/assets/app-design/desktop/image-eyecam.jpg";
import faceit from "@/assets/app-design/desktop/image-faceit.jpg";
import todo from "@/assets/app-design/desktop/image-todo.jpg";
import loopstudios from "@/assets/app-design/desktop/image-loopstudios.jpg";

import change from "@/assets/graphic-design/desktop/image-change.jpg";
import boxedWater from "@/assets/graphic-design/desktop/image-boxed-water.jpg";
import science from "@/assets/graphic-design/desktop/image-science.jpg";

export type Project = {
  title: string;
  description: string;
  image: StaticImageData;
};

export type CategorySlug = "web-design" | "app-design" | "graphic-design";

export type Category = {
  slug: CategorySlug;
  title: string;
  description: string;
  cardImage: ResponsiveSources;
  projects: Project[];
};

export const categories: Category[] = [
  {
    slug: "web-design",
    title: "Web Design",
    description:
      "We build websites that serve as powerful marketing tools and bring memorable brand experiences.",
    cardImage: {
      mobile: webCardMobile,
      tablet: webCardTablet,
      desktop: webCardDesktop,
    },
    projects: [
      {
        title: "Express",
        description: "A multi-carrier shipping website for ecommerce businesses",
        image: express,
      },
      {
        title: "Transfer",
        description: "Site for low-cost money transfers and sending money within seconds",
        image: transfer,
      },
      {
        title: "Photon",
        description: "A state-of-the-art music player with high-resolution audio and DSP effects",
        image: photon,
      },
      {
        title: "Builder",
        description: "Connects users with local contractors based on their location",
        image: builder,
      },
      {
        title: "Blogr",
        description: "Blogr is a platform for creating an online blog or publication",
        image: blogr,
      },
      {
        title: "Camp",
        description: "Get expert training in coding, data, design, and digital marketing",
        image: camp,
      },
    ],
  },
  {
    slug: "app-design",
    title: "App Design",
    description:
      "Our mobile designs bring intuitive digital solutions to your customers right at their fingertips.",
    cardImage: {
      mobile: appCardMobile,
      tablet: appCardTablet,
      desktop: appCardDesktop,
    },
    projects: [
      {
        title: "Airfilter",
        description: "Solving the problem of poor indoor air quality by filtering the air",
        image: airfilter,
      },
      {
        title: "Eyecam",
        description: "Product that lets you edit your favorite photos and videos at any time",
        image: eyecam,
      },
      {
        title: "Faceit",
        description: "Get to meet your favorite internet superstar with the faceit app",
        image: faceit,
      },
      {
        title: "Todo",
        description: "A todo app that features cloud sync with light and dark mode",
        image: todo,
      },
      {
        title: "Loopstudios",
        description: "A VR experience app made for Loopstudios",
        image: loopstudios,
      },
    ],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    description:
      "We deliver eye-catching branding materials that are tailored to meet your business objectives.",
    cardImage: {
      mobile: graphicCardMobile,
      tablet: graphicCardTablet,
      desktop: graphicCardDesktop,
    },
    projects: [
      {
        title: "Tim Brown",
        description: "A book cover designed for Tim Brown’s new release, ‘Change’",
        image: change,
      },
      {
        title: "Boxed Water",
        description: "A simple packaging concept made for Boxed Water",
        image: boxedWater,
      },
      {
        title: "Science!",
        description: "A poster made in collaboration with the Federal Art Project",
        image: science,
      },
    ],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getOtherCategories(slug: CategorySlug): Category[] {
  return categories.filter((category) => category.slug !== slug);
}
