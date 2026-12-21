import Link from "next/link"

export default function Nav () {
    return (
        <nav>
            <div className="nav-inner">
                <Link className="site-name" href="/">hollyngrade</Link>
                <div className="nav-links-container">
                    <ul>
                        <li><Link className="coming-soon" href="/garden">Garden</Link></li>
                        <li><Link className="coming-soon" href="/koda-and-chasm">Koda + Chasm</Link></li>
                        <li><Link href="/booth">Booth</Link></li>
                        {/* <li><Link href="/az-gauntlet">A-Z</Link></li> */}
                        {/* <li><Link href="/events">Events</Link></li> */}
                        <li className="booth-page-nav text-right" style={{ display: 'none' }}><Link href="https://twitch.tv/hollyngrade">twitch.tv/hollyngrade</Link></li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}