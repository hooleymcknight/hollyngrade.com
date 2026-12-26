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
    summary?: string;
    story?: string;
    story2?:string;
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
    description: "Booth's melanoma was removed, but the pathology came back malignant. Donate to help cover his surgery and care.",
    openGraph: {
        "type": "website",
        title: "Help Booth",
        description: "Booth's melanoma was removed, but the pathology came back malignant. Donate to help cover his surgery and care.",
        images: [{ url: "https://hollyngrade.com/booth/Booth_Discord_Embed.png", width: 1600, height: 800, alt: "Booth, an orange cat, with the surgery fund total: $3,400" }],
        url: "https://hollyngrade.com/booth",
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
export default function BoothPromo({
    photoSrc = "./booth/images/booth_1920x1080_color-overlay.jpg",
    photoAlt = "Booth, a fluffy orange and white cat, resting on the carpet",
    eyebrow = "Fundraiser stream",
    headingLead = "Help",
    headingName = "Booth",
    subheading = "Surgery fundraiser",
    summary = "Booth's melanoma was removed with clean margins, but the pathology came back malignant (high grade). He sees an oncologist in about two weeks, and what we do from here matters. Donations are still needed for his care.",
    story = "The pathology report came back malignant (high-grade cutaneous melanoma). The whole mass was removed with clean margins and his lymph nodes looked healthy. The report cites a study of cats with high-grade melanoma: median survival 90 days, average 131 days. Those are group numbers, not a prediction for Booth, and his vet says to be wary of them. He sees an oncologist in about two weeks. What we do from here matters a lot. I was laid off in October and can't cover this alone. We're about halfway to the surgery goal. Thank you to everyone who has helped!",
    story2 = "Immunotherapy is available for dogs with melanomas and is sometimes prescribed off label to cats, particularly if they've had their melanoma fully excised already. Immunotherapy is intended to help the body fight off microscopic spread of the cancer. Booth is a great candidate for this. There aren't enough studies to suggest whether this will be successful for him or not, but the risks of this immunotherapy is low for cats, unlike chemotherapy. The cost of this can be up to $5,000 for the first round of shots, then $700-1,200 for semiannual boosters. At present, I'm not concerned with these future costs yet, just the surgery. I'm hopeful that this is a path forward for Booth. His prognosis remains unclear due to the lack of research on cats with melanoma, but we can choose to hold onto hope with this path for him.",
    fundLabel = "Surgery fund",
    fundAmount = "$3,400",
    fundRaised = "$2,371",
    fundPercent = 69,
    surgeryLabel = "Always Open",
    surgeryDate = "Donations",
    surgeryFootnote = "Any time, any amount",
    streamLabel = "Last Fundraiser",
    streamDate = "Fri, Jan 15",
    streamTime = "11 AM PST",
    siteName = "hollyngrade",
    twitchUrl = "https://twitch.tv/hollyngrade",
    twitchText = "Watch live on Twitch",
    donateUrl = "https://tiny.cc/helpbooth",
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

                    <div className="booth-promo__story">{summary}</div>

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

            <div className="booth-promo__main">
                <div className="booth-promo__hero">
                    <h2 className="mb-8">More of the story</h2>
                    <div className="booth-promo__story w-full">{story}</div>

                  <h2 className="mt-10 mb-8">A possible path forward</h2>
                    <div className="booth-promo__story w-full">{story2}</div>
                </div>
            </div>
        </div>
    );
}