import {
  desktopAssets,
  tabletAssets,
  mobileAssets,
} from "./assets";

type AssetSet = typeof desktopAssets | typeof tabletAssets | typeof mobileAssets;

type Store = "Google Play" | "App Store";

type LogoProps = {
  assets: AssetSet;
  className?: string;
};

export function Logo({ assets, className }: LogoProps) {
  return (
    <div className={`h-[32px] overflow-clip relative w-[128px] ${className ?? ""}`}>
      <div className="absolute bottom-0 left-0 right-3/4 top-0">
        <img alt="" className="absolute block max-w-none size-full" src={assets.logomark} />
      </div>
      <div className="absolute inset-[23.29%_6.36%_10.68%_33.21%]">
        <img alt="Landify" className="absolute block max-w-none size-full" src={assets.logoLandify} />
      </div>
      <div className="absolute inset-[15%_0.2%_71.88%_93.81%]">
        <img alt="" className="absolute block max-w-none size-full" src={assets.logoTm} />
      </div>
    </div>
  );
}

type StoreBadgeProps = {
  assets: AssetSet;
  store?: Store;
  className?: string;
};

export function StoreBadge({ assets, store = "Google Play", className }: StoreBadgeProps) {
  const isAppStore = store === "App Store";
  return (
    <div className={`h-[40px] overflow-clip relative w-[135px] ${className ?? ""}`}>
      <img
        alt={store}
        className="absolute block max-w-none size-full"
        src={isAppStore ? assets.storeApple : assets.storeGoogle}
      />
      {isAppStore ? (
        <>
          <div className="absolute inset-[21.8%_73.54%_23.76%_13.33%]">
            <img alt="" className="absolute block max-w-none size-full" src={assets.storeAppleGroup} />
          </div>
          <div className="absolute inset-[21.09%_12.95%_16.27%_31.45%]">
            <img alt="" className="absolute block max-w-none size-full" src={assets.storeAppleText} />
          </div>
        </>
      ) : (
        <>
          <div className="absolute inset-[17.16%_6.8%_14.81%_30.4%]">
            <div className="absolute inset-[-0.37%_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={assets.storeGoogleText} />
            </div>
          </div>
          <div className="absolute inset-[17.83%_75.51%_17.82%_7.38%]">
            <img alt="" className="absolute block max-w-none size-full" src={assets.storeGoogleLogo} />
          </div>
        </>
      )}
    </div>
  );
}

type QuoteMarkProps = {
  assets: AssetSet;
  className?: string;
};

export function QuoteMark({ assets, className }: QuoteMarkProps) {
  return (
    <div className={`h-[26px] overflow-clip relative w-[32px] ${className ?? ""}`}>
      <div className="absolute inset-[0_0.44%_0_0]">
        <img alt="" className="absolute block max-w-none size-full" src={assets.testimonialQuote} />
      </div>
    </div>
  );
}
