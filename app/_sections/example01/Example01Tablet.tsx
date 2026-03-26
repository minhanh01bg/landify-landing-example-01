import type { ReactNode } from "react";

import { tabletAssets } from "./assets";
import { Logo, QuoteMark, StoreBadge } from "./shared";

type Metric = {
  label: string;
  value: string;
  icon: ReactNode;
};

type Feature = {
  title: string;
  description: string;
  icon: ReactNode;
};

type Testimonial = {
  brand: "Hubspot" | "Airbnb" | "Strapi";
  quote: string;
  name: string;
  title: string;
};

const navItems = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Careers", href: "#integrations" },
  { label: "Help", href: "#footer" },
];

const featureDescription =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed erat nibh tristique ipsum.";

const metrics: Metric[] = [
  {
    value: "10,000+",
    label: "Downloads per day",
    icon: (
      <div className="relative size-[32px] shrink-0 overflow-clip">
        <div className="absolute inset-[0_70.83%_0_0] rounded-[2px] bg-[#8b5cf6]" />
        <div className="absolute inset-[0_33.33%_0_37.5%] rounded-[2px] bg-[#8b5cf6]" />
        <div className="absolute inset-[25%_0_25%_75%] rounded-[2px] bg-[#8b5cf6]" />
      </div>
    ),
  },
  {
    value: "2 Million",
    label: "Users",
    icon: (
      <div className="relative size-[32px] shrink-0 overflow-clip">
        <div className="absolute inset-[8.33%] rounded-full border-[4px] border-[#8b5cf6]" />
        <div className="absolute inset-[29.17%] rounded-full bg-[#8b5cf6]" />
      </div>
    ),
  },
  {
    value: "500+",
    label: "Clients",
    icon: (
      <div className="relative size-[32px] shrink-0 overflow-clip">
        <div className="absolute inset-[4.17%] rounded-[6px] border-[3px] border-[#8b5cf6]" />
        <div className="absolute inset-x-[20.83%] top-1/2 h-[3px] -translate-y-1/2 bg-[#8b5cf6]" />
        <div className="absolute inset-y-[20.83%] left-1/2 w-[3px] -translate-x-1/2 bg-[#8b5cf6]" />
      </div>
    ),
  },
  {
    value: "140",
    label: "Countries",
    icon: (
      <div className="relative size-[32px] shrink-0 overflow-clip">
        <div className="absolute inset-[4.17%] rounded-full border-[3px] border-[#8b5cf6]" />
        <div className="absolute inset-x-[20.83%] top-1/2 h-[3px] -translate-y-1/2 bg-[#8b5cf6]" />
        <div className="absolute inset-y-[20.83%] left-1/2 w-[3px] -translate-x-1/2 bg-[#8b5cf6]" />
      </div>
    ),
  },
];

const features: Feature[] = [
  {
    title: "Robust workflow",
    description: featureDescription,
    icon: (
      <div className="relative size-[32px]">
        <div className="absolute inset-y-1 left-[7px] w-[6px] rounded-full bg-[#8b5cf6]" />
        <div className="absolute inset-y-1 right-[7px] w-[6px] rounded-full bg-[#22d3ee]" />
      </div>
    ),
  },
  {
    title: "Flexibility",
    description: featureDescription,
    icon: (
      <div className="relative size-[32px]">
        <div className="absolute inset-[6px] rounded-full border-[4px] border-[#8b5cf6]" />
        <div className="absolute inset-[12px] rounded-full bg-[#22d3ee]" />
      </div>
    ),
  },
  {
    title: "User friendly",
    description: featureDescription,
    icon: (
      <div className="relative size-[32px]">
        <div className="absolute inset-x-[6px] top-[6px] h-[8px] rounded-full bg-[#8b5cf6]" />
        <div className="absolute inset-x-[6px] bottom-[6px] h-[8px] rounded-full bg-[#22d3ee]" />
      </div>
    ),
  },
  {
    title: "Multiple layouts",
    description: featureDescription,
    icon: (
      <div className="relative size-[32px]">
        <div className="absolute left-[5px] top-[5px] size-[8px] rounded-[2px] bg-[#8b5cf6]" />
        <div className="absolute right-[5px] top-[5px] size-[8px] rounded-[2px] bg-[#22d3ee]" />
        <div className="absolute bottom-[5px] left-[5px] size-[8px] rounded-[2px] bg-[#c4b5fd]" />
        <div className="absolute bottom-[5px] right-[5px] size-[8px] rounded-[2px] bg-[#8b5cf6]" />
      </div>
    ),
  },
  {
    title: "Better components",
    description: featureDescription,
    icon: (
      <div className="relative size-[32px]">
        <div className="absolute inset-x-[6px] top-[7px] h-[6px] rounded-full bg-[#8b5cf6]" />
        <div className="absolute inset-x-[6px] bottom-[7px] h-[6px] rounded-full bg-[#22d3ee]" />
        <div className="absolute inset-y-[7px] left-[13px] w-[6px] rounded-full bg-[#c4b5fd]" />
      </div>
    ),
  },
  {
    title: "Well organised",
    description: featureDescription,
    icon: (
      <div className="relative size-[32px]">
        <div className="absolute inset-[6px] rounded-[6px] border-[3px] border-[#8b5cf6]" />
        <div className="absolute left-[10px] top-[10px] h-[4px] w-[12px] rounded-full bg-[#22d3ee]" />
        <div className="absolute left-[10px] top-[18px] h-[4px] w-[8px] rounded-full bg-[#8b5cf6]" />
      </div>
    ),
  },
];

const testimonials: Testimonial[] = [
  {
    brand: "Hubspot",
    quote:
      "To quickly start my startup landing page design, I was looking for a landing page UI Kit. Landify is one of the best landing page UI kit I have come across. It's so flexible, well organised and easily editable.",
    name: "Floyd Miles",
    title: "Vice President, GoPro",
  },
  {
    brand: "Airbnb",
    quote:
      "We used Landify and created a landing page for our startup within a week. The UI Kit is simple and highly intuitive, so anyone can use it.",
    name: "Jane Cooper",
    title: "CEO, Airbnb",
  },
  {
    brand: "Strapi",
    quote: "Landify saved our time in designing my company page.",
    name: "Kristin Watson",
    title: "Co-Founder, Strapi",
  },
];

const footerRowOne = [
  { label: "Download Now", href: "#cta" },
  { label: "License", href: "#footer" },
];

const footerRowTwo = [
  { label: "About", href: "#hero" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "News", href: "#testimonials" },
  { label: "Help", href: "#footer" },
  { label: "Contact", href: "#footer" },
];

function BrandLogo({ brand, className }: { brand: Testimonial["brand"]; className?: string }) {
  if (brand === "Hubspot") {
    return <img alt="Hubspot" className={className} src={tabletAssets.clientHubspot} />;
  }

  if (brand === "Airbnb") {
    return <img alt="Airbnb" className={className} src={tabletAssets.clientAirbnb} />;
  }

  return (
    <div className={className}>
      <div className="absolute inset-[15.25%_77.71%_28.15%_7.35%]">
        <img alt="" className="absolute block size-full max-w-none" src={tabletAssets.clientStrapi1} />
      </div>
      <div className="absolute inset-[15.25%_77.71%_1.52%_0.33%]">
        <img alt="" className="absolute block size-full max-w-none" src={tabletAssets.clientStrapi2} />
      </div>
      <div className="absolute inset-[43.11%_85.06%_28.15%_7.35%]">
        <img alt="" className="absolute block size-full max-w-none" src={tabletAssets.clientStrapi3} />
      </div>
      <div className="absolute inset-[0_0_8.5%_31.3%]">
        <img alt="Strapi" className="absolute block size-full max-w-none" src={tabletAssets.clientStrapi4} />
      </div>
    </div>
  );
}

function TestimonialCard({ brand, quote, name, title }: Testimonial) {
  return (
    <div className="flex w-full max-w-[340px] shrink-0 flex-col gap-[32px] rounded-[8px] bg-white p-[32px] shadow-[0px_4px_8px_-2px_rgba(17,24,39,0.1),0px_2px_4px_-2px_rgba(17,24,39,0.06)]">
      <BrandLogo
        brand={brand}
        className={brand === "Hubspot" ? "relative h-[32px] w-[112px] overflow-clip" : "relative h-[32px] w-[103px] overflow-clip"}
      />
      <div className="flex items-start gap-[16px] overflow-clip">
        <QuoteMark assets={tabletAssets} className="relative h-[13px] w-[16px] shrink-0 overflow-clip" />
        <div className="flex min-h-px min-w-px flex-[1_0_0] flex-col items-start gap-[24px] overflow-clip not-italic">
          <p
            className="relative w-full shrink-0 font-sans text-[18px] font-normal leading-[28px] text-[#111827]"
            style={{ fontFeatureSettings: "'liga' 0" }}
          >
            {quote}
          </p>
          <div className="flex w-full flex-col items-start overflow-clip">
            <p
              className="relative w-full shrink-0 font-sans text-[18px] font-bold leading-[28px] text-[#111827]"
              style={{ fontFeatureSettings: "'liga' 0" }}
            >
              {name}
            </p>
            <p
              className="relative w-full shrink-0 font-sans text-[14px] font-normal leading-[20px] text-[#6b7280]"
              style={{ fontFeatureSettings: "'liga' 0" }}
            >
              {title}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div className="flex w-full max-w-[328px] shrink-0 flex-col items-center gap-[24px] overflow-clip text-center">
      <div className="flex shrink-0 items-center justify-center p-[8px]">{feature.icon}</div>
      <div className="flex w-full shrink-0 flex-col items-center gap-[8px] overflow-clip not-italic text-[#111827]">
        <p
          className="relative w-full shrink-0 font-sans text-[24px] font-bold leading-[32px]"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          {feature.title}
        </p>
        <p
          className="relative w-full shrink-0 font-sans text-[16px] font-normal leading-[26px] text-[#374151]"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          {feature.description}
        </p>
      </div>
    </div>
  );
}

function LogoCloudsSection() {
  return (
    <div className="flex w-full max-w-[768px] shrink-0 flex-col items-center bg-white px-[40px] py-[24px]">
      <div className="h-px w-full">
        <img alt="" className="block size-full max-w-none" src={tabletAssets.line} />
      </div>
      <div className="flex w-full items-center justify-center px-[24px] py-[24px]">
        <img alt="Client logos" className="block h-auto w-full max-w-[560px]" src={tabletAssets.logosCluster} />
      </div>
      <div className="h-px w-full">
        <img alt="" className="block size-full max-w-none" src={tabletAssets.line} />
      </div>
    </div>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="flex w-full max-w-[768px] shrink-0 flex-col items-center gap-[48px] bg-white px-[40px] py-[72px]">
      <div className="flex w-full max-w-[632px] flex-col items-center gap-[8px] text-center not-italic text-[#111827]">
        <p
          className="w-full font-sans text-[36px] font-bold leading-[45px] tracking-[-0.9px]"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          Tailor-made features
        </p>
        <p
          className="w-full font-sans text-[18px] font-normal leading-[28px] text-[#374151]"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          Lorem ipsum is common placeholder text used to demonstrate the graphic elements of a document or visual presentation.
        </p>
      </div>
      <div className="grid w-full grid-cols-2 gap-x-[24px] gap-y-[40px]">
        {features.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </div>
    </section>
  );
}

function TestimonialSection() {
  return (
    <section id="testimonials" className="relative flex w-full max-w-[768px] shrink-0 flex-col overflow-clip bg-[#d5fafc] px-[40px] py-[88px]">
      <div className="absolute left-[32px] top-[32px] h-[96px] w-[118px] overflow-clip opacity-30">
        <img alt="" className="absolute block size-full max-w-none" src={tabletAssets.quoteMark} />
      </div>
      <div className="relative z-10 flex w-full max-w-[520px] flex-col items-start gap-[8px] not-italic text-[#111827]">
        <p
          className="w-full font-sans text-[36px] font-bold leading-[45px] tracking-[-0.9px]"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          Real Stories from Real Customers
        </p>
        <p className="font-sans text-[18px] font-normal leading-[28px]" style={{ fontFeatureSettings: "'liga' 0" }}>
          Get inspired by these stories.
        </p>
      </div>
      <div className="relative z-10 mt-[48px] grid w-full grid-cols-2 gap-[24px]">
        <div className="flex items-start justify-center pt-[96px]">
          <TestimonialCard {...testimonials[0]} />
        </div>
        <div className="flex flex-col gap-[24px]">
          <TestimonialCard {...testimonials[1]} />
          <div className="flex justify-center">
            <TestimonialCard {...testimonials[2]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricsSection() {
  return (
    <section id="pricing" className="flex w-full max-w-[768px] shrink-0 flex-col gap-[40px] bg-white px-[40px] py-[72px]">
      <div className="flex w-full max-w-[420px] flex-col items-start gap-[8px] not-italic text-[#111827]">
        <p
          className="w-full font-sans text-[36px] font-bold leading-[45px] tracking-[-0.9px]"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          Our 18 years of achievements
        </p>
        <p className="font-sans text-[18px] font-normal leading-[28px]" style={{ fontFeatureSettings: "'liga' 0" }}>
          With our super powers we have reached this
        </p>
      </div>
      <div className="grid w-full grid-cols-2 gap-x-[24px] gap-y-[32px]">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex items-center gap-[16px]">
            <div className="flex shrink-0 items-center p-[8px]">{metric.icon}</div>
            <div className="flex min-h-px min-w-px flex-[1_0_0] flex-col items-start overflow-clip not-italic text-[#111827]">
              <p
                className="w-full font-sans text-[30px] font-bold leading-[38px] tracking-[-0.75px]"
                style={{ fontFeatureSettings: "'liga' 0" }}
              >
                {metric.value}
              </p>
              <p
                className="w-full font-sans text-[16px] font-normal leading-[24px]"
                style={{ fontFeatureSettings: "'liga' 0" }}
              >
                {metric.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function IntegrationsSection() {
  const logos = [
    tabletAssets.clientLogoMark1,
    tabletAssets.clientLogoMark2,
    tabletAssets.clientLogoMark3,
    tabletAssets.clientLogoMark4,
    tabletAssets.clientLogoMark5,
    tabletAssets.clientLogoMark6,
    tabletAssets.clientLogoMark7,
  ];

  return (
    <section id="integrations" className="flex w-full max-w-[768px] shrink-0 flex-col items-start overflow-clip bg-white px-[40px] py-[72px]">
      <div className="h-px w-full">
        <img alt="" className="block size-full max-w-none" src={tabletAssets.line} />
      </div>
      <div className="flex w-full flex-col items-center gap-[40px] py-[48px]">
        <div className="flex w-full max-w-[600px] flex-col items-center gap-[8px] text-center not-italic text-[#111827]">
          <p
            className="w-full font-sans text-[36px] font-bold leading-[45px] tracking-[-0.9px]"
            style={{ fontFeatureSettings: "'liga' 0" }}
          >
            Easy integrations with 170+ tools
          </p>
          <p
            className="w-full font-sans text-[18px] font-normal leading-[28px]"
            style={{ fontFeatureSettings: "'liga' 0" }}
          >
            Connect Landify with your favourite tools that you use daily and keep things on track.
          </p>
        </div>
        <div className="relative flex w-full max-w-[584px] items-center justify-center px-[24px] py-[8px]">
          <img alt="" className="absolute inset-0 block size-full max-w-none" src={tabletAssets.vector20} />
          <div className="relative grid grid-cols-4 gap-[40px] px-[40px] py-[32px]">
            {logos.map((logo, index) => (
              <div
                key={"integration-logo-" + index}
                className="relative flex size-[64px] items-center justify-center rounded-[16px] bg-white shadow-[0px_10px_20px_0px_rgba(41,41,42,0.07)]"
              >
                <img alt="" className="block size-[64px] max-w-none" height="64" src={logo} width="64" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section id="cta" className="flex w-full max-w-[768px] shrink-0 flex-col overflow-clip bg-[#1db5be] px-[40px] pt-[64px]">
      <div className="flex w-full flex-col items-start gap-[40px]">
        <div className="flex w-full max-w-[560px] flex-col items-start gap-[8px] not-italic text-[#111827]">
          <p
            className="w-full font-sans text-[36px] font-bold leading-[45px] tracking-[-0.9px]"
            style={{ fontFeatureSettings: "'liga' 0" }}
          >
            Manage all projects from your mobile
          </p>
          <p
            className="w-full font-sans text-[18px] font-normal leading-[28px]"
            style={{ fontFeatureSettings: "'liga' 0" }}
          >
            Download the app to manage your projects, keep track of the progress and complete tasks without procastinating. Stay on track and complete on time!
          </p>
        </div>
        <div className="flex flex-col items-start gap-[8px] overflow-clip">
          <a
            href="#hero"
            className="font-sans text-[18px] font-medium leading-[28px] text-[#111827] not-italic"
            style={{ fontFeatureSettings: "'liga' 0" }}
          >
            Get the App
          </a>
          <div className="flex items-start gap-[12px] overflow-clip">
            <StoreBadge assets={tabletAssets} className="relative h-[40px] w-[135px] shrink-0 overflow-clip" />
            <StoreBadge assets={tabletAssets} className="relative h-[40px] w-[135px] shrink-0 overflow-clip" store="App Store" />
          </div>
        </div>
      </div>
      <div className="relative mt-[32px] flex h-[420px] w-full items-end justify-center overflow-hidden">
        <div className="absolute bottom-[-40px] left-[96px] h-[360px] w-[180px] shadow-[0px_24px_48px_0px_rgba(17,24,39,0.25)]">
          <div className="absolute inset-[3.02%_6.28%_2.56%_6.51%]">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 bg-white" />
              <img alt="" className="absolute size-full max-w-none object-cover" src={tabletAssets.screenAlt} />
            </div>
          </div>
          <img alt="" className="absolute inset-0 size-full max-w-none object-cover pointer-events-none" src={tabletAssets.mobile} />
        </div>
        <div className="absolute right-[96px] top-[16px] h-[360px] w-[180px] shadow-[0px_24px_48px_0px_rgba(17,24,39,0.25)]">
          <div className="absolute inset-[3.02%_6.28%_2.56%_6.51%]">
            <img alt="" className="absolute inset-0 size-full max-w-none object-cover pointer-events-none" src={tabletAssets.screen} />
          </div>
          <img alt="" className="absolute inset-0 size-full max-w-none object-cover pointer-events-none" src={tabletAssets.mobile} />
        </div>
      </div>
    </section>
  );
}

function FooterSection() {
  return (
    <footer id="footer" className="flex w-full max-w-[768px] shrink-0 items-start justify-between gap-[32px] bg-black px-[40px] py-[56px]">
      <div className="flex shrink-0 flex-col items-start gap-[24px] overflow-clip">
        <img alt="Landify logomark" className="size-[32px] shrink-0" src={tabletAssets.logomark} />
        <div className="flex shrink-0 flex-col items-start gap-[12px] overflow-clip font-sans text-[16px] font-normal leading-[24px] text-white not-italic">
          <div className="flex flex-wrap items-center gap-x-[24px] gap-y-[8px] overflow-clip">
            {footerRowOne.map((item) => (
              <a key={item.label} href={item.href} className="shrink-0" style={{ fontFeatureSettings: "'liga' 0" }}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex max-w-[420px] flex-wrap items-center gap-x-[24px] gap-y-[8px] overflow-clip">
            {footerRowTwo.map((item) => (
              <a key={item.label} href={item.href} className="shrink-0" style={{ fontFeatureSettings: "'liga' 0" }}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <p
          className="font-sans text-[14px] font-normal leading-[20px] text-[#d1d5db] not-italic"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          © 2021 Landify UI Kit. All rights reserved
        </p>
      </div>
      <div className="flex w-[176px] shrink-0 flex-col items-start gap-[16px] overflow-clip">
        <p
          className="min-w-full font-sans text-[18px] font-medium leading-[28px] text-[#d1d5db] not-italic"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          Get the App
        </p>
        <StoreBadge assets={tabletAssets} className="relative h-[40px] w-[135px] shrink-0 overflow-clip" store="App Store" />
        <StoreBadge assets={tabletAssets} className="relative h-[40px] w-[135px] shrink-0 overflow-clip" />
      </div>
    </footer>
  );
}

export default function Example01Tablet() {
  return (
    <div className="w-full overflow-x-hidden bg-white">
      <div className="relative mx-auto flex w-full max-w-[768px] flex-col items-center bg-white" data-name="Example 01 - Tablet" data-node-id="1973:6589">
        <section id="hero" className="relative flex w-full max-w-[768px] shrink-0 flex-col overflow-clip bg-white" data-name="Hero 03">
          <div className="absolute inset-x-0 top-0 h-[820px]">
            <img alt="" className="absolute block size-full max-w-none" src={tabletAssets.background} />
          </div>
          <div className="relative z-10 flex w-full items-center justify-between px-[40px] py-[24px]">
            <div className="flex items-center gap-[24px] overflow-clip">
              <Logo assets={tabletAssets} className="relative h-[32px] w-[128px] shrink-0 overflow-clip" />
              <div className="flex items-center gap-[4px] overflow-clip">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex shrink-0 items-center px-[8px] py-[4px] font-sans text-[14px] font-semibold leading-[20px] text-[#111827] not-italic whitespace-nowrap"
                    style={{ fontFeatureSettings: "'liga' 0" }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            <StoreBadge assets={tabletAssets} className="relative h-[40px] w-[135px] shrink-0 overflow-clip" />
          </div>
          <div className="relative z-10 flex w-full flex-col items-center px-[40px] pb-[64px] pt-[24px]">
            <div className="flex w-full max-w-[648px] flex-col items-center gap-[32px] text-center">
              <div className="flex w-full flex-col items-center gap-[16px] overflow-clip not-italic">
                <p
                  className="w-full font-sans text-[48px] font-bold leading-[60px] tracking-[-1.2px] text-[#111827]"
                  style={{ fontFeatureSettings: "'liga' 0" }}
                >
                  The easiest way to manage projects
                </p>
                <p
                  className="w-full max-w-[600px] font-sans text-[18px] font-normal leading-[28px] text-[#374151]"
                  style={{ fontFeatureSettings: "'liga' 0" }}
                >
                  From the small stuff to the big picture, organizes the work so teams know what to do, why it matters, and how to get it done.
                </p>
              </div>
              <div className="flex items-center gap-[16px]">
                <a href="#cta" className="flex shrink-0 items-center justify-center rounded-[8px] bg-[#7c3aed]">
                  <span
                    className="flex shrink-0 items-center justify-center rounded-[8px] px-[24px] py-[16px] text-center font-sans text-[16px] font-semibold leading-[24px] text-white not-italic whitespace-nowrap"
                    style={{ fontFeatureSettings: "'liga' 0" }}
                  >
                    Get Started
                  </span>
                </a>
                <button type="button" className="flex shrink-0 items-center justify-center rounded-[8px]">
                  <span className="flex shrink-0 items-center justify-center gap-[8px] rounded-[8px] px-[24px] py-[16px]">
                    <span className="relative size-[24px] shrink-0">
                      <span className="absolute inset-[8.33%]">
                        <span className="absolute inset-[-5%]">
                          <img alt="" className="block size-full max-w-none" src={tabletAssets.icon} />
                        </span>
                      </span>
                    </span>
                    <span
                      className="shrink-0 whitespace-nowrap text-center font-sans text-[16px] font-semibold leading-[24px] text-[#7c3aed] not-italic"
                      style={{ fontFeatureSettings: "'liga' 0" }}
                    >
                      Watch Video
                    </span>
                  </span>
                </button>
              </div>
            </div>
            <div className="relative mt-[56px] h-[560px] w-full max-w-[520px]">
              <div className="absolute left-1/2 top-0 h-[560px] w-[280px] -translate-x-1/2 shadow-[0px_24px_48px_0px_rgba(17,24,39,0.25)]">
                <div className="absolute inset-[3.02%_6.28%_2.56%_6.51%]">
                  <img alt="" className="absolute inset-0 size-full max-w-none object-cover pointer-events-none" src={tabletAssets.screen} />
                </div>
                <img alt="" className="absolute inset-0 size-full max-w-none object-cover pointer-events-none" src={tabletAssets.mobile} />
              </div>
            </div>
          </div>
        </section>
        <LogoCloudsSection />
        <FeaturesSection />
        <TestimonialSection />
        <MetricsSection />
        <IntegrationsSection />
        <CTASection />
        <FooterSection />
      </div>
    </div>
  );
}
