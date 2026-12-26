'use client';
import Marquee from '../../components/marquee/marquee';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeartPulse, faSkull } from "@fortawesome/free-solid-svg-icons";

import './dbhMarquee.css';
import characters from './killablesStatus.json';

type KillableEntryType = {
    name: string;
    status: string;
}

const canRevive = (status: string) => (status !== 'dead' && status !== 'alive') ? `${status} ·` : '';

function KillableEntry({ name, status }: KillableEntryType): React.ReactElement {
    const statusIcon = status === 'alive' ? faHeartPulse : faSkull;
    return (
        <div className="menu-row">
            <span className="status"><FontAwesomeIcon icon={statusIcon}style={{ 'filter': 'drop-shadow(0 0 3px var(--cyan))' }} /> {canRevive(status)}&nbsp;&nbsp;</span>
            <span className="person">{name}</span>
        </div>
    )
}

function DbhKillables(): React.ReactElement {

    return (
        <>
            <div className="main-container" data-game="detroit-become-human">
                <Marquee repeatCount={4}>

                    <div className="menu-row" style={{
                        position: 'relative', width: 40, height: 20,
                        display: 'flex', alignItems: 'center'
                     }}>
                        <img src="/twitch/detroit-become-human/dbh-icon-cutout2_200x.png" alt="" width="20" height="20" 
                            style={{ 
                                height: 40, width: 40,
                                position: 'relative', display: 'block',
                                filter: 'drop-shadow(0 0 3px var(--cyan))',
                                maxWidth: 'unset'
                            }}
                        />
                    </div>

                    { characters.map(char => 
                        <KillableEntry name={char.name} status={char.status} />
                    )}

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
            <DbhKillables />
        </>
    )
}