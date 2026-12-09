'use client';
import { MouseEvent, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import BentoBoxCompartment from "@/app/(site)/components/bentoBoxCompartment";

import WatchOnTwitch from "../components/twitch/watchTwitchBtn";

import data from "@/data/az/az_2026.json";
import TwitchPlayer from "../components/twitch/twitchPlayer";

import "@/app/(site)/styles/az.css";

// type AzDataType = {
//     type: string;
//     label: string;
//     start: string;
//     games: string[];
//     backup_games?: string[];
//     games_played: string[];
//     vod: string;
//     post_summary: string;
// }
// const azData: AzDataType[] = data.days;

const today = new Date();

// const startDay = new Date('2026-10-23T00:00:00-07:00');

// calendar date in Pacific - "2026-10-23"
const pacificDate = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });

export default function SecondShift() {
    const [twitchLive, setTwitchLive] = useState<boolean>(false);
    

    // useEffect(() => {
    //     const loadTime = new Date();
    //     const deadlineDate = new Date(voteDeadlineStr);
    //     setDeadlinePassed(loadTime.getTime() > deadlineDate.getTime());
    //     setVoteDeadline(deadlineDate.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short'}));
    // });

    return (
        <main data-page="az" className="relative az-block grid grid-cols-[1fr] sm:grid-cols-[repeat(4,minmax(0,1fr))] auto-rows-[minmax(200px,auto)] w-[95%] max-w-[var(--max-page-width)] mx-auto px-0 pb-48 sm:pb-32 gap-4">

            <BentoBoxCompartment startCol={1} endCol={3} startRow={1} endRow={3}>
                <div className="flex flex-row flex-wrap justify-center items-center gap-6 text-center sm:text-left">
                    

                    
                    <h1 style={{ fontSize: 40 }} className={"az-accent max-w-xs font-semibold leading-10 tracking-tight"}>
                        Stream Gauntlet
                    </h1>

                    <div className="flex flex-col flex-nowrap">
                        <p className=" text-[18px] leading-7 my-0 mt-4 md:block">
                            Each day, I'll play a game whose title starts with the next letter of the alphabet. Experience the gauntlet with&nbsp;me!
                        </p>
                    </div>
                    <div className="ml-0 w-full">
                        {/* <WatchOnTwitch /> */}
                    </div>

                    <div className={'az-progress-bar flex flex-col w-full'}>
                        <div className="flex justify-between w-full">
                            <span className="uppercase font-semibold tracking-wide text-sm">
                                Starting Oct 23
                            </span>
                            <span className="uppercase font-semibold tracking-wide text-sm">
                                26 Letters
                            </span>
                        </div>
                        <div style={{ background: 'rgba(255, 255, 255, 0.4)' }} className="h-[5px] w-full rounded-[8px] mt-2">
                            <div className="w-0 bg-[var(--az-accent)] h-[5px] rounded-[8px]" style={{ width: `100%` }} ></div>
                        </div>
                    </div>
                </div>
            </BentoBoxCompartment>

            <BentoBoxCompartment startCol={3} endCol={5} startRow={2} endRow={twitchLive ? 4 : 3}>
                <div className="flex flex-row flex-wrap justify-start items-center w-full gap-6 text-center sm:text-left">

                    {/* <DetailCard 
                        letter={sdLetter}
                        games={sdDataObj?.games || []}
                        start={sdDataObj?.start}
                        day={selectedDay}
                        today={today}
                    /> */}

                    <TwitchPlayer channelName="hollyngrade" reportLive={(status) => { setTwitchLive(status); }} />
                </div>
            </BentoBoxCompartment>

            <BentoBoxCompartment startCol={1} endCol={3} startRow={3} endRow={5}
                classes="upcoming-letters"
            >
                <div id="all-letters" className={'flex flex-row flex-wrap justify-start all-letters'}>
                    
                </div>
            </BentoBoxCompartment>

            <BentoBoxCompartment startCol={3} endCol={5} startRow={twitchLive ? 4 : 3} endRow={twitchLive ? 4 : 3}>
                <h2>Backup Games</h2>
                
            </BentoBoxCompartment>

        </main>
    );
}