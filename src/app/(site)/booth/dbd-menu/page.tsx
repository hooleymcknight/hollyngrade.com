'use client';
import { useSearchParams } from "next/navigation";
import { Suspense } from 'react';

import "../progress/progbar.css";
import "@/../public/booth/styles/dbd-marquee.css";
import Marquee from '../../components/marquee/marquee';

function DbdMenu(): React.ReactElement {
    const params = useSearchParams();
    const stream: string | null = params.get('stream');

    return (
        <>
            { stream ? 
                <link href={"/booth/styles/" + stream + ".css"} rel="stylesheet" />
            : null }

            <div className="main-container" data-stream={stream ? stream : 'default'}>
                <Marquee repeatCount={4}>

                    <div className="menu-row" style={{ position: 'relative', width: 20, height: 20 }}>
                        <img src="/booth/assets/booth-purple.png" alt="Booth the cat" width="20" height="20" 
                            style={{ 
                                height: 20, width: 20,
                                position: 'absolute', display: 'block',
                                top: 0, left: 0,
                                filter: 'drop-shadow(0 0 3px #a855f7)'
                            }}
                        />
                    </div>

                    {/* DBD MENU */}
                    {/* <div className="menu-row">
                        <span className="dollars">$1 ·&nbsp;</span>
                        <span className="meal">Guess the killer for the next match</span>
                    </div> */}
                    <div className="menu-row">
                        <span className="dollars">$3 ·&nbsp;</span>
                        <span className="meal">Play perkless</span>
                    </div>
                    <div className="menu-row">
                        <span className="dollars">$3 ·&nbsp;</span>
                        <span className="meal">Pick my item + add-ons</span>
                    </div>
                    <div className="menu-row">
                        <span className="dollars">$5 ·&nbsp;</span>
                        <span className="meal">Reverse headphones</span>
                    </div>
                    <div className="menu-row">
                        <span className="dollars">$5 ·&nbsp;</span>
                        {/* <span className="meal">I must always&nbsp;unhook <span className="side-dish">Mandatory hero.</span></span> */}
                        {/* <span className="meal"><span><span style={{ fontVariantCaps: 'small-caps', fontSize: 24 }}>Mandatory Hero:</span> I must always unhook</span></span> */}
                         <span className="meal">I must always go for&nbsp;unhook</span>
                    </div>
                    <div className="menu-row">
                        <span className="dollars">$7 ·&nbsp;</span>
                        <span className="meal">No pallets. <span className="side-dish"><u>DOUBLE</u> it for no&nbsp;windows</span></span>
                    </div>
                    <div className="menu-row">
                        <span className="dollars">$10 ·&nbsp;</span>
                        <span className="meal">Brightness cranked up&nbsp;or&nbsp;down</span>
                    </div>
                    <div className="menu-row">
                        <span className="dollars">$10 ·&nbsp;</span>
                        <span className="meal">No audio</span>
                    </div>
                    <div className="menu-row">
                        <span className="dollars">$15 ·&nbsp;</span>
                        <span className="meal">Crouch only for 1 match. <span className="side-dish">&nbsp;&nbsp;+$2 for no Urban&nbsp;Evasion</span></span>
                    </div>
                    <div className="menu-row">
                        <span className="dollars">$15 ·&nbsp;</span>
                        <span className="meal">Play blindfolded</span>
                    </div>

                </Marquee>
            </div>
        </>
    );
}

export default function DbdMenuMarquee() {
    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&display=swap"
                rel="stylesheet"
            />
            <style>{'html, body { background: transparent !important; } nav { display: none !important; }'}</style>
            <Suspense>
                <DbdMenu />
            </Suspense>
        </>
    )
}