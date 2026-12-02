import type { Metadata } from "next";

import talentDesktop from "@/assets/about/desktop/image-world-class-talent.jpg";
import talentTablet from "@/assets/about/tablet/image-world-class-talent.jpg";
import talentMobile from "@/assets/about/mobile/image-world-class-talent.jpg";
import dealDesktop from "@/assets/about/desktop/image-real-deal.jpg";
import dealTablet from "@/assets/about/tablet/image-real-deal.jpg";
import dealMobile from "@/assets/about/mobile/image-real-deal.jpg";
import { AboutHero } from "@/components/about/AboutHero";
import { ContentBlock } from "@/components/about/ContentBlock";
import { CallToAction } from "@/components/layout/CallToAction";
import { LocationLinks } from "@/components/LocationLinks";
import { Leaf } from "@/components/ui/Leaf";

export const metadata: Metadata = {
  title: "About",
  description:
    "Designo is a creative agency founded in 2010: strategists, problem-solvers and technologists crafting brands, products and digital experiences.",
};

export default function AboutPage() {
  return (
    <div className="relative isolate overflow-x-clip">
      <Leaf className="top-80 left-0" />
      <Leaf className="top-405.5 left-[calc(50%+6.875rem)] rotate-180" />

      <AboutHero />

      <div className="md:mt-30 lg:mt-40">
        <ContentBlock
          headingId="talent-heading"
          title="World-class talent"
          paragraphs={[
            "We are a crew of strategists, problem-solvers, and technologists. Every design is thoughtfully crafted from concept to launch, ensuring success in its given market. We are constantly updating our skills in a myriad of platforms.",
            "Our team is multi-disciplinary and we are not merely interested in form — content and meaning are just as important. We give great importance to craftsmanship, service, and prompt delivery. Clients have always been impressed with our high-quality outcomes that encapsulates their brand’s story and mission.",
          ]}
          images={{ mobile: talentMobile, tablet: talentTablet, desktop: talentDesktop }}
          imageSide="left"
          desktopPattern="three-circles"
          staticOnDesktop
        />
      </div>

      <div className="mt-30 lg:mt-40">
        <LocationLinks />
      </div>

      <div className="mt-30 lg:mt-40">
        <ContentBlock
          headingId="deal-heading"
          title="The real deal"
          paragraphs={[
            "As strategic partners in our clients’ businesses, we are ready to take on any challenge as our own. Solving real problems require empathy and collaboration, and we strive to bring a fresh perspective to every opportunity. We make design and technology more accessible and give you tools to measure success.",
            "We are visual storytellers in appealing and captivating ways. By combining business and marketing strategies, we inspire audiences to take action and drive real results.",
          ]}
          images={{ mobile: dealMobile, tablet: dealTablet, desktop: dealDesktop }}
          imageSide="right"
          desktopPattern="two-circles"
        />
      </div>

      <div className="mt-30 lg:mt-40">
        <CallToAction />
      </div>
    </div>
  );
}
