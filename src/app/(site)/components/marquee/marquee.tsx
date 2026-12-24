import { ReactNode, Children } from "react"

import "./marquee.css";

type MarqueeProps = {
    children?: ReactNode;
    repeatCount?: number;
}

export default function Marquee ({ children, repeatCount }: MarqueeProps) {
    const items = Children.map(children, (child: ReactNode) => (
        <li>{child}</li>
    ));

    return (
        <div className="marquee">
            <div className="marquee-track">
                { Array.from({ length: (repeatCount ?? 1) }, (_: unknown, i: number) => (
                    <ul key={i}>{items}</ul>
                ))}
            </div>
        </div>
    )
}