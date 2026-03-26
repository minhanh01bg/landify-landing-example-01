import type { ReactNode } from "react";

import { desktopAssets } from "./assets";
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
  cardClassName: string;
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
      <div className="overflow-clip relative shrink-0 size-[32px]">
        <div className="absolute bottom-1/4 left-3/4 right-0 top-1/4">
          <div className="absolute inset-0 rounded-[2px] bg-[#8b5cf6]" />
        </div>
        <div className="absolute inset-[0_70.83%_0_0]">
          <div className="absolute inset-0 rounded-[2px] bg-[#8b5cf6]" />
        </div>
        <div className="absolute inset-[0_33.33%_0_37.5%]">
          <div className="absolute inset-0 rounded-[2px] bg-[#8b5cf6]" />
        </div>
      </div>
    ),
  },
  {
    value: "2 Million",
    label: "Users",
    icon: (
      <div className="overflow-clip relative shrink-0 size-[32px]">
        <div className="absolute inset-[8.33%] rounded-full border-[4px] border-[#8b5cf6]" />
        <div className="absolute inset-[29.17%] rounded-full bg-[#8b5cf6]" />
      </div>
    ),
  },
  {
    value: "500+",
    label: "Clients",
    icon: (
      <div className="overflow-clip relative shrink-0 size-[32px]">
        <div className="absolute inset-[4.17%] rounded-[6px] border-[3px] border-[#8b5cf6]" />
        <div className="absolute inset-x-[20.83%] top-[50%] h-[3px] -translate-y-1/2 bg-[#8b5cf6]" />
        <div className="absolute inset-y-[20.83%] left-[50%] w-[3px] -translate-x-1/2 bg-[#8b5cf6]" />
      </div>
    ),
  },
  {
    value: "140",
    label: "Countries",
    icon: (
      <div className="overflow-clip relative shrink-0 size-[32px]">
        <div className="absolute inset-[4.17%] rounded-full border-[3px] border-[#8b5cf6]" />
        <div className="absolute inset-x-[20.83%] top-[50%] h-[3px] -translate-y-1/2 bg-[#8b5cf6]" />
        <div className="absolute inset-y-[20.83%] left-[50%] w-[3px] -translate-x-1/2 bg-[#8b5cf6]" />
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
        <div className="absolute left-[5px] bottom-[5px] size-[8px] rounded-[2px] bg-[#c4b5fd]" />
        <div className="absolute right-[5px] bottom-[5px] size-[8px] rounded-[2px] bg-[#8b5cf6]" />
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
      "To quickly start my startup landing page design, I was looking for a landing page UI Kit. Landify is one of the best landing page UI kit I have come across. It’s so flexible, well organised and easily editable.",
    name: "Floyd Miles",
    title: "Vice President, GoPro",
    cardClassName:
      "absolute right-[calc(50%+16px)] top-[340px] w-[384px] rounded-[8px] bg-white p-[32px] shadow-[0px_4px_8px_-2px_rgba(17,24,39,0.1),0px_2px_4px_-2px_rgba(17,24,39,0.06)]",
  },
  {
    brand: "Strapi",
    quote: "Landify saved our time in designing my company page.",
    name: "Kristin Watson",
    title: "Co-Founder, Strapi",
    cardClassName:
      "absolute left-[calc(50%+16px)] top-[540px] w-[384px] rounded-[8px] bg-white p-[32px] shadow-[0px_4px_8px_-2px_rgba(17,24,39,0.1),0px_2px_4px_-2px_rgba(17,24,39,0.06)]",
  },
  {
    brand: "Airbnb",
    quote:
      "We used Landify and created a landing page for our startup within a week. The UI Kit is simple and highly intuitive, so anyone can use it.",
    name: "Jane Cooper",
    title: "CEO, Airbnb",
    cardClassName:
      "absolute left-[calc(50%+16px)] top-[228px] w-[384px] rounded-[8px] bg-white p-[32px] shadow-[0px_4px_8px_-2px_rgba(17,24,39,0.1),0px_2px_4px_-2px_rgba(17,24,39,0.06)]",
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
    return <img alt="Hubspot" className={className} src={desktopAssets.clientHubspot} />;
  }

  if (brand === "Airbnb") {
    return <img alt="Airbnb" className={className} src={desktopAssets.clientAirbnb} />;
  }

  return (
    <div className={className}>
      <div className="absolute inset-[15.25%_77.71%_28.15%_7.35%]">
        <img alt="" className="absolute block max-w-none size-full" src={desktopAssets.clientStrapi1} />
      </div>
      <div className="absolute inset-[15.25%_77.71%_1.52%_0.33%]">
        <img alt="" className="absolute block max-w-none size-full" src={desktopAssets.clientStrapi2} />
      </div>
      <div className="absolute inset-[43.11%_85.06%_28.15%_7.35%]">
        <img alt="" className="absolute block max-w-none size-full" src={desktopAssets.clientStrapi3} />
      </div>
      <div className="absolute inset-[0_0_8.5%_31.3%]">
        <img alt="Strapi" className="absolute block max-w-none size-full" src={desktopAssets.clientStrapi4} />
      </div>
    </div>
  );
}

function TestimonialCard({ brand, quote, name, title, cardClassName }: Testimonial) {
  return (
    <div className={cardClassName}>
      <div className="flex flex-col gap-[32px] overflow-clip">
        <BrandLogo
          brand={brand}
          className={brand === "Hubspot" ? "relative h-[32px] w-[112px] overflow-clip" : "relative h-[32px] w-[103px] overflow-clip"}
        />
        <div className="flex items-start gap-[16px] overflow-clip">
          <QuoteMark assets={desktopAssets} className="relative h-[13px] w-[16px] shrink-0 overflow-clip" />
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
    </div>
  );
}

function MetricsSection() {
  return (
    <div id="pricing" className="relative flex w-full max-w-[1440px] shrink-0 items-center gap-[32px] bg-white px-[112px] py-[80px]">
      <div className="relative flex w-[592px] shrink-0 flex-col items-start gap-[8px] overflow-clip not-italic text-[#111827]">
        <p
          className="relative w-full shrink-0 font-sans text-[48px] font-bold leading-[60px] tracking-[-1.2px]"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          Our 18 years of achievements
        </p>
        <p
          className="relative w-full shrink-0 font-sans text-[18px] font-normal leading-[28px]"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          With our super powers we have reached this
        </p>
      </div>
      <div className="relative flex shrink-0 flex-col items-center gap-[40px] overflow-clip">
        {[metrics.slice(0, 2), metrics.slice(2)].map((row, rowIndex) => (
          <div key={"metric-row-" + rowIndex} className="relative flex shrink-0 items-center gap-[32px] overflow-clip">
            {row.map((metric) => (
              <div key={metric.label} className="relative flex w-[280px] shrink-0 items-center gap-[16px]">
                <div className="relative flex shrink-0 items-center p-[8px]">{metric.icon}</div>
                <div className="relative flex min-h-px min-w-px flex-[1_0_0] flex-col items-start overflow-clip not-italic text-[#111827]">
                  <p
                    className="relative w-full shrink-0 font-sans text-[36px] font-bold leading-[45px] tracking-[-0.9px]"
                    style={{ fontFeatureSettings: "'liga' 0" }}
                  >
                    {metric.value}
                  </p>
                  <p
                    className="relative w-full shrink-0 font-sans text-[16px] font-normal leading-[24px]"
                    style={{ fontFeatureSettings: "'liga' 0" }}
                  >
                    {metric.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div className="relative flex w-[384px] shrink-0 flex-col items-center gap-[24px] overflow-clip">
      <div className="relative flex shrink-0 items-center justify-center p-[8px]">{feature.icon}</div>
      <div className="relative flex w-full shrink-0 flex-col items-center gap-[8px] overflow-clip text-center not-italic text-[#111827]">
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

function FeaturesSection() {
  return (
    <div id="features" className="relative flex w-full max-w-[1440px] shrink-0 flex-col items-center gap-[64px] bg-white px-[112px] py-[96px]">
      <div className="relative flex w-[800px] shrink-0 flex-col items-center gap-[8px] overflow-clip text-center not-italic text-[#111827]">
        <p
          className="relative w-full shrink-0 font-sans text-[48px] font-bold leading-[60px] tracking-[-1.2px]"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          Tailor-made features
        </p>
        <p
          className="relative w-full shrink-0 font-sans text-[18px] font-normal leading-[28px] text-[#374151]"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          Lorem ipsum is common placeholder text used to demonstrate the graphic elements of a document or visual presentation.
        </p>
      </div>
      <div className="relative flex w-full shrink-0 flex-col items-start gap-[48px] overflow-clip">
        {[features.slice(0, 3), features.slice(3)].map((row, rowIndex) => (
          <div key={"feature-row-" + rowIndex} className="relative flex w-full shrink-0 items-start gap-[30px] overflow-clip">
            {row.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function LogoCloudsSection() {
  return (
    <div className="relative flex w-full max-w-[1440px] shrink-0 flex-col items-start bg-white px-[112px] py-[16px]">
      <div className="relative h-px w-[1216px] shrink-0">
        <img alt="" className="absolute block size-full max-w-none" src={desktopAssets.line} />
      </div>
      <div className="relative flex w-[1216px] shrink-0 items-center justify-center px-[96px] py-[24px]">
        <div className="relative flex shrink-0 items-center gap-[64px]">
          <img alt="Airbnb" className="h-[28px] w-auto" src={desktopAssets.clientAirbnb} />
          <img alt="Hubspot" className="h-[32px] w-auto" src={desktopAssets.clientHubspot} />
          <img alt="Google" className="h-[24px] w-auto" src={desktopAssets.clientLogoMark2} />
          <img alt="Microsoft" className="h-[24px] w-auto" src={desktopAssets.clientLogoMark1} />
          <img alt="Walmart" className="h-[24px] w-auto" src={desktopAssets.clientLogoMark6} />
          <img alt="FedEx" className="h-[24px] w-auto" src={desktopAssets.clientLogoMark7} />
        </div>
      </div>
      <div className="relative h-px w-[1216px] shrink-0">
        <img alt="" className="absolute block size-full max-w-none" src={desktopAssets.line} />
      </div>
    </div>
  );
}

function TestimonialSection() {
  return (
    <div id="testimonials" className="relative h-[892px] w-full max-w-[1440px] shrink-0 overflow-clip bg-[#d5fafc]">
      <div className="absolute left-[112px] top-[64px] h-[116px] w-[142px] overflow-clip opacity-30">
        <div className="absolute inset-[0_0.44%_0_0]">
          <img alt="" className="absolute block size-full max-w-none" src={desktopAssets.quoteMark} />
        </div>
      </div>
      <div className="absolute left-[calc(8.33%+96px)] top-[120px] flex w-[488px] flex-col items-start gap-[8px] overflow-clip not-italic text-[#111827]">
        <p
          className="relative w-full shrink-0 font-sans text-[48px] font-bold leading-[60px] tracking-[-1.2px]"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          Real Stories from Real Customers
        </p>
        <p
          className="relative w-full shrink-0 font-sans text-[18px] font-normal leading-[28px]"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          Get inspired by these stories.
        </p>
      </div>
      {testimonials.map((testimonial) => (
        <TestimonialCard key={testimonial.name} {...testimonial} />
      ))}
    </div>
  );
}

function IntegrationsSection() {
  const logosTop = [
    desktopAssets.clientLogoMark1,
    desktopAssets.clientLogoMark2,
    desktopAssets.clientLogoMark3,
    desktopAssets.clientLogoMark4,
  ];
  const logosBottom = [
    desktopAssets.clientLogoMark5,
    desktopAssets.clientLogoMark6,
    desktopAssets.clientLogoMark7,
  ];

  return (
    <div id="integrations" className="relative flex w-full max-w-[1440px] shrink-0 flex-col items-start overflow-clip bg-white px-[112px] py-[80px]">
      <div className="relative h-px w-[1216px] shrink-0">
        <img alt="" className="absolute block size-full max-w-none" src={desktopAssets.line} />
      </div>
      <div className="relative flex shrink-0 items-start gap-[32px]">
        <div className="relative flex w-[488px] shrink-0 flex-col items-start gap-[8px] overflow-clip py-[40px] not-italic text-[#111827]">
          <p
            className="relative w-full shrink-0 font-sans text-[48px] font-bold leading-[60px] tracking-[-1.2px]"
            style={{ fontFeatureSettings: "'liga' 0" }}
          >
            Easy integrations with 170+ tools
          </p>
          <p
            className="relative w-full shrink-0 font-sans text-[18px] font-normal leading-[28px]"
            style={{ fontFeatureSettings: "'liga' 0" }}
          >
            Connect Landify with your favourite tools that you use daily and keep things on track.
          </p>
        </div>
        <div className="relative h-[270px] w-[696px] shrink-0 overflow-clip">
          <div className="absolute left-[78px] top-0 h-[270px] w-[540px]">
            <img alt="" className="absolute block size-full max-w-none" src={desktopAssets.vector20} />
          </div>
          <div className="absolute left-[124px] top-[40px] flex flex-col items-center gap-[64px]">
            <div className="relative flex shrink-0 items-center gap-[64px]">
              {logosTop.map((logo, index) => (
                <div
                  key={"integration-top-" + index}
                  className="relative size-[64px] shrink-0 shadow-[0px_10px_20px_0px_rgba(41,41,42,0.07)]"
                >
                  <img alt="" className="absolute block size-full max-w-none" height="64" src={logo} width="64" />
                </div>
              ))}
            </div>
            <div className="relative flex shrink-0 items-center gap-[64px]">
              {logosBottom.map((logo, index) => (
                <div
                  key={"integration-bottom-" + index}
                  className="relative size-[64px] shrink-0 shadow-[0px_10px_20px_0px_rgba(41,41,42,0.07)]"
                >
                  <img alt="" className="absolute block size-full max-w-none" height="64" src={logo} width="64" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CTASection() {
  return (
    <div id="cta" className="relative flex w-full max-w-[1440px] shrink-0 items-center gap-[32px] overflow-clip bg-[#1db5be] px-[112px]">
      <div className="relative flex shrink-0 flex-col items-start gap-[48px] overflow-clip">
        <div className="relative flex w-[592px] shrink-0 flex-col items-start gap-[8px] overflow-clip not-italic text-[#111827]">
          <p
            className="relative w-full shrink-0 font-sans text-[48px] font-bold leading-[60px] tracking-[-1.2px]"
            style={{ fontFeatureSettings: "'liga' 0" }}
          >
            Manage all projects from your mobile
          </p>
          <p
            className="relative w-full shrink-0 font-sans text-[18px] font-normal leading-[28px]"
            style={{ fontFeatureSettings: "'liga' 0" }}
          >
            Download the app to manage your projects, keep track of the progress and complete tasks without procastinating. Stay on track and complete on time!
          </p>
        </div>
        <div className="relative flex shrink-0 flex-col items-start gap-[8px] overflow-clip">
          <p
            className="relative shrink-0 whitespace-nowrap font-sans text-[18px] font-medium leading-[28px] text-[#111827]"
            style={{ fontFeatureSettings: "'liga' 0" }}
          >
            Get the App
          </p>
          <div className="relative flex shrink-0 items-start gap-[12px] overflow-clip">
            <StoreBadge assets={desktopAssets} className="relative h-[40px] w-[135px] shrink-0 overflow-clip" />
            <StoreBadge assets={desktopAssets} className="relative h-[40px] w-[135px] shrink-0 overflow-clip" store="App Store" />
          </div>
        </div>
      </div>
      <div className="relative h-[558px] w-[592px] shrink-0 overflow-clip">
        <div className="absolute left-[48px] top-[-80px] h-[464px] w-[232px] shadow-[0px_24px_48px_0px_rgba(17,24,39,0.25)]">
          <div className="absolute inset-[3.02%_6.28%_2.56%_6.51%]">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 bg-white" />
              <img alt="" className="absolute size-full max-w-none object-cover" src={desktopAssets.screenAlt} />
            </div>
          </div>
          <img alt="" className="absolute inset-0 size-full max-w-none object-cover pointer-events-none" src={desktopAssets.mobile} />
        </div>
        <div className="absolute bottom-[-80px] right-[48px] h-[464px] w-[232px] shadow-[0px_24px_48px_0px_rgba(17,24,39,0.25)]">
          <div className="absolute inset-[3.02%_6.28%_2.56%_6.51%]">
            <img alt="" className="absolute inset-0 size-full max-w-none object-cover pointer-events-none" src={desktopAssets.screen} />
          </div>
          <img alt="" className="absolute inset-0 size-full max-w-none object-cover pointer-events-none" src={desktopAssets.mobile} />
        </div>
      </div>
    </div>
  );
}

function FooterSection() {
  return (
    <div id="footer" className="relative flex w-full max-w-[1440px] shrink-0 items-start justify-between bg-black px-[112px] py-[64px]">
      <div className="relative flex shrink-0 flex-col items-start gap-[24px] overflow-clip">
        <img alt="Landify logomark" className="relative size-[32px] shrink-0" src={desktopAssets.logomark} />
        <div className="relative flex shrink-0 flex-col items-start gap-[12px] overflow-clip whitespace-nowrap font-sans text-[16px] font-normal leading-[24px] text-white not-italic">
          <div className="relative flex shrink-0 items-center gap-[24px] overflow-clip">
            {footerRowOne.map((item) => (
              <a key={item.label} href={item.href} className="relative shrink-0" style={{ fontFeatureSettings: "'liga' 0" }}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="relative flex shrink-0 items-center gap-[24px] overflow-clip">
            {footerRowTwo.map((item) => (
              <a key={item.label} href={item.href} className="relative shrink-0" style={{ fontFeatureSettings: "'liga' 0" }}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <p
          className="relative shrink-0 whitespace-nowrap font-sans text-[14px] font-normal leading-[20px] text-[#d1d5db] not-italic"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          © 2021 Landify UI Kit. All rights reserved
        </p>
      </div>
      <div className="relative flex w-[176px] shrink-0 flex-col items-start gap-[16px] overflow-clip">
        <p
          className="relative min-w-full shrink-0 font-sans text-[18px] font-medium leading-[28px] text-[#d1d5db] not-italic"
          style={{ fontFeatureSettings: "'liga' 0" }}
        >
          Get the App
        </p>
        <StoreBadge assets={desktopAssets} className="relative h-[40px] w-[135px] shrink-0 overflow-clip" store="App Store" />
        <StoreBadge assets={desktopAssets} className="relative h-[40px] w-[135px] shrink-0 overflow-clip" />
      </div>
    </div>
  );
}

export default function Example01Desktop() {
  return (
    <div className="w-full overflow-x-hidden bg-white">
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center bg-white" data-name="Example 01 - Desktop" data-node-id="1973:6580">
        <div id="hero" className="relative h-[866px] w-full max-w-[1440px] shrink-0 overflow-clip bg-white" data-name="Hero 03" data-node-id="1973:6581">
          <div className="absolute left-0 top-0 h-[866px] w-full">
            <img alt="" className="absolute block size-full max-w-none" src={desktopAssets.background} />
          </div>
          <div className="absolute left-[112px] top-[152px] flex items-start gap-[32px]">
            <div className="relative flex w-[696px] shrink-0 flex-col items-start gap-[32px] overflow-clip pr-[48px] pt-[96px]">
              <div className="relative flex w-full shrink-0 flex-col items-start gap-[16px] overflow-clip not-italic">
                <p
                  className="relative w-full shrink-0 font-sans text-[60px] font-bold leading-[72px] tracking-[-1.5px] text-[#111827]"
                  style={{ fontFeatureSettings: "'liga' 0" }}
                >
                  The easiest way to manage projects
                </p>
                <p
                  className="relative w-full shrink-0 font-sans text-[18px] font-normal leading-[28px] text-[#374151]"
                  style={{ fontFeatureSettings: "'liga' 0" }}
                >
                  From the small stuff to the big picture, organizes the work so teams know what to do, why it matters, and how to get it done.
                </p>
              </div>
              <div className="relative flex shrink-0 items-center gap-[16px]">
                <a href="#cta" className="relative flex shrink-0 items-center justify-center rounded-[8px] bg-[#7c3aed]">
                  <span
                    className="relative flex shrink-0 items-center justify-center rounded-[8px] px-[24px] py-[16px] text-center font-sans text-[16px] font-semibold leading-[24px] text-white not-italic whitespace-nowrap"
                    style={{ fontFeatureSettings: "'liga' 0" }}
                  >
                    Get Started
                  </span>
                </a>
                <button type="button" className="relative flex shrink-0 items-center justify-center rounded-[8px]">
                  <span className="relative flex shrink-0 items-center justify-center gap-[8px] rounded-[8px] px-[24px] py-[16px]">
                    <span className="relative size-[24px] shrink-0">
                      <span className="absolute inset-[8.33%]">
                        <span className="absolute inset-[-5%]">
                          <img alt="" className="block size-full max-w-none" src={desktopAssets.icon} />
                        </span>
                      </span>
                    </span>
                    <span
                      className="relative shrink-0 whitespace-nowrap text-center font-sans text-[16px] font-semibold leading-[24px] text-[#7c3aed] not-italic"
                      style={{ fontFeatureSettings: "'liga' 0" }}
                    >
                      Watch Video
                    </span>
                  </span>
                </button>
              </div>
            </div>
            <div className="relative h-[640px] w-[488px] shrink-0">
              <div className="absolute left-[84px] top-0 h-[640px] w-[320px] shadow-[0px_24px_48px_0px_rgba(17,24,39,0.25)]">
                <div className="absolute inset-[3.02%_6.28%_2.56%_6.51%]">
                  <img alt="" className="absolute inset-0 size-full max-w-none object-cover pointer-events-none" src={desktopAssets.screen} />
                </div>
                <img alt="" className="absolute inset-0 size-full max-w-none object-cover pointer-events-none" src={desktopAssets.mobile} />
              </div>
            </div>
          </div>
          <div className="absolute left-0 top-0 h-[80px] w-full">
            <div className="absolute left-[112px] top-1/2 flex -translate-y-1/2 items-center gap-[32px] overflow-clip">
              <Logo assets={desktopAssets} className="relative h-[32px] w-[128px] shrink-0 overflow-clip" />
              <div className="relative flex shrink-0 items-center gap-[8px] overflow-clip">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="relative flex shrink-0 items-center px-[8px] py-[4px] font-sans text-[14px] font-semibold leading-[20px] text-[#111827] not-italic whitespace-nowrap"
                    style={{ fontFeatureSettings: "'liga' 0" }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="absolute right-[112px] top-1/2 flex -translate-y-1/2 items-center gap-[12px] overflow-clip">
              <StoreBadge assets={desktopAssets} className="relative h-[40px] w-[135px] shrink-0 overflow-clip" />
              <StoreBadge assets={desktopAssets} className="relative h-[40px] w-[135px] shrink-0 overflow-clip" store="App Store" />
            </div>
          </div>
        </div>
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
