'use client';
import Image from "next/image";
import BentoBoxCompartment from "@/app/(site)/components/bentoBoxCompartment";
import { useState } from "react";

export default function BoothUpload(): React.JSX.Element {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<string>("");
    const [uploading, setUploading] = useState<boolean>(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
        e.preventDefault();
        if (!file) return;

        setUploading(true);
        setStatus("");

        const formData: FormData = new FormData();
        formData.append("photo", file);

        try {
            const res: Response = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            setStatus(res.ok ? "Uploaded!" : "Upload failed.");
        } catch {
            setStatus("Upload failed.");
        } finally {
            setUploading(false);
        }
    }

    return (
        <main data-page="index" className="grid grid-cols-[repeat(4,minmax(0,1fr))] auto-rows-[minmax(200px,auto)] w-[95%] max-w-[var(--max-page-width)] mx-auto pb-32 gap-4">

            <BentoBoxCompartment startCol={2} endCol={4} startRow={1} endRow={1}>
                <h1 className="bento-eyebrow">Upload Booth Pics</h1>
                <form onSubmit={handleSubmit}>
                    <input
                        name="booth-pic"
                        type="file"
                        accept="image/*"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setFile(e.target.files?.[0] ?? null)
                        }
                    />
                    <button type="submit" disabled={!file || uploading}>
                        {uploading ? "Uploading..." : "Upload"}
                    </button>
                    <p>{status}</p>
                </form>
            </BentoBoxCompartment>

        </main>
    );
}
