import type { ReactElement } from "react";
import type { Metadata, Viewport } from "next";
import "./booth.css";

// ---------- Props ----------
export interface BoothPromoProps {
    photoSrc: string;
    photoAlt?: string;
    eyebrow?: string;
    headingLead?: string;
    headingName?: string;
    subheading?: string;
    story?: string;
    fundLabel?: string;
    fundAmount?: string;
    fundRaised?: string;
    fundPercent?: number;
    surgeryLabel?: string;
    surgeryDate?: string;
    surgeryFootnote?: string;
    streamLabel?: string;
    streamDate?: string;
    streamTime?: string;
    siteName?: string;
    twitchUrl?: string;
    twitchText?: string;
    donateUrl?: string;
    donateText?: string;
    navLinkText?: string;
}

export const metadata: Metadata = {
    metadataBase: new URL("https://hollyngrade.com"),
    title: "Help Booth",
    description: "Booth has had to have a possibly dangerous melanoma removed. Donate to help cover surgery costs.",
    openGraph: {
        "type": "website",
        title: "Help Booth",
        description: "Booth has had to have a possibly dangerous melanoma removed. Donate to help cover surgery costs.",
        images: [{ url: "https://hollyngrade.com/booth/Booth_Discord_Embed.png", width: 1600, height: 800, alt: "Booth, an orange cat, with the surgery fund total: $3,400" }],
        url: "https://hollyngrade.com.com/booth",
    },
    twitter: {
        card: "summary_large_image",
        images: ["https://hollyngrade.com/booth/Booth_Discord_Embed.png"],
    },
};

export const viewport: Viewport = {
    themeColor: "#a855f7",
}

// ---------- Component ----------
export function BoothPromo({
    photoSrc = "./booth/images/booth_1920x1080_color-overlay.jpg",
    photoAlt = "Booth, a fluffy orange and white cat, resting on the carpet",
    eyebrow = "Fundraiser stream",
    headingLead = "Help",
    headingName = "Booth",
    subheading = "Surgery fundraiser",
    story = "Booth, my 10 y/o baby boo boo (cat), had melanoma. I caught it early, and his surgery went well. He's home and eating. I was laid off in October and can't cover the cost alone, so I'm doing some fundraising to get it covered. We're about halfway to the goal. Thank you to everyone who has helped!",
    fundLabel = "Surgery fund",
    fundAmount = "$3,400",
    fundRaised = "$1,630",
    fundPercent = 48,
    surgeryLabel = "This Friday · all\u00A0day",
    surgeryDate = "Fri, Dec 18",
    surgeryFootnote = "11 AM PST",
    streamLabel = "Last Fundraiser",
    streamDate = "Fri, Jan 15",
    streamTime = "11 AM PST",
    siteName = "hollyngrade",
    twitchUrl = "https://twitch.tv/hollyngrade",
    twitchText = "Watch live on Twitch",
    donateUrl = "https://streamelements.com/hollyngrade/tip",
    donateText = "Donate to Booth",
    navLinkText = "twitch.tv/hollyngrade",
}: BoothPromoProps): ReactElement {
    return (
        <div className="booth-promo">
            {/* Top bar */}
            {/* <div className="booth-promo__nav">
                <div className="booth-promo__brand">{siteName}</div>
                <div className="booth-promo__nav-link">{navLinkText}</div>
            </div> */}

            <div className="booth-promo__main">
                {/* Left card */}
                <div className="booth-promo__hero">
                    <div className="booth-promo__title-group">
                        <div className="booth-promo__eyebrow">{eyebrow}</div>
                        <div className="booth-promo__heading">
                            {headingLead} <span className="booth-promo__heading-name">{headingName}</span>
                        </div>
                        <div className="booth-promo__subheading">{subheading}</div>
                    </div>

                    <div className="booth-promo__story">{story}</div>

                    <div className="booth-promo__info-row">
                        <div className="booth-promo__info-card">
                            <div className="booth-promo__info-label">{surgeryLabel}</div>
                            <div className="booth-promo__info-value-row">
                                <div className="booth-promo__info-value">{surgeryDate}</div>
                                <div className="booth-promo__info-time">{surgeryFootnote}</div>
                            </div>
                        </div>
                        <div className="booth-promo__info-card">
                            <div className="booth-promo__info-label">{streamLabel}</div>
                            <div className="booth-promo__info-value-row">
                                <div className="booth-promo__info-value">{streamDate}</div>
                                <div className="booth-promo__info-time">{streamTime}</div>
                            </div>
                        </div>
                    </div>

                    <div className="booth-promo__button-row">
                        <a
                            href={twitchUrl} target="_blank"
                            className="booth-promo__button booth-promo__button--primary"
                        >
                            {twitchText}
                        </a>
                        <a
                            href={donateUrl} target="_blank"
                            className="booth-promo__button booth-promo__button--secondary"
                        >
                            {donateText}
                        </a>
                    </div>
                </div>

                {/* Right photo card */}
                <div className="booth-promo__photo-card">
                    <img src={photoSrc} alt={photoAlt} className="booth-promo__photo" />
                    <div className="booth-promo__photo-tint" />
                    <div className="booth-promo__fund">
                        <div className="booth-promo__fund-label">{fundLabel}</div>
                        <div className="booth-promo__fund-amount-row">
                            <div className="booth-promo__fund-raised">{fundRaised}/</div>
                            <div className="booth-promo__fund-amount">{fundAmount}</div>
                        </div>
                        <div
                            className="booth-promo__fund-bar"
                            role="progressbar"
                            aria-label="Surgery fund progress"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={fundPercent}
                        >
                            <div className="booth-promo__fund-bar-fill" style={{ width: `${fundPercent}%` }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BoothPromo;

/*
  Usage:

    import BoothPromo from "./BoothPromo";
    import boothPhoto from "./booth.jpg";

    <BoothPromo photoSrc={boothPhoto} />

  Needs Inter loaded once in your app, e.g. in index.html:

    <link rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&display=swap">
*/
