import { getServerSession } from "next-auth";
import { signIn, signOut } from "next-auth/react";
import { authOptions } from "@/lib/auth";
import BoothUpload from "./boothUpload";
import NoUpload from "./noUploadForYou";

export default async function Page() {
    const session = await getServerSession(authOptions);

    if (session && session.user && session.user.id) {
        if (session.user.id === process.env.HOLLYN_TWITCH_ID) {
            return <BoothUpload />
        }
    }
    else {
        signIn("twitch", { callbackUrl: '/booth/upload' });
        return (
            <NoUpload />
        )
    }

    return (
        <>
            <p>no upload for you!</p>
        </>
    );
}