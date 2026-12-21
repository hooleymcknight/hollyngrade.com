"use client";
import { signIn } from "next-auth/react";
import BentoBoxCompartment from "../../components/bentoBoxCompartment";

export default function NoUpload() {
    return (
        <main data-page="index" className="grid grid-cols-[repeat(4,minmax(0,1fr))] auto-rows-[minmax(200px,auto)] w-[95%] max-w-[var(--max-page-width)] mx-auto pb-32 gap-4">
        
            <BentoBoxCompartment startCol={2} endCol={4} startRow={1} endRow={1}>
                <button className="twitch-btn twitch-signin mb-4 sm:mb-0 justify-center max-w-[300px] mx-auto!" onClick={() => { signIn("twitch", { callbackUrl: '/booth/upload' }); }}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="inline-block mr-2" width="22" height="22" viewBox="0 0 640 640">
                        {/* Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc. */}
                        <path d="M455.4 167.5L416.8 167.5L416.8 277.2L455.4 277.2L455.4 167.5zM349.2 167L310.6 167L310.6 276.8L349.2 276.8L349.2 167zM185 64L88.5 155.4L88.5 484.6L204.3 484.6L204.3 576L300.8 484.6L378.1 484.6L551.9 320L551.9 64L185 64zM513.3 301.8L436.1 374.9L358.9 374.9L291.3 438.9L291.3 374.9L204.4 374.9L204.4 100.6L513.3 100.6L513.3 301.8z"/>
                    </svg>
                    Sign in with Twitch
                </button>
            </BentoBoxCompartment>
        </main>
    )
}