type BoothFeedStyle = {
    borderRadius?: string;
    border?: string;
    matColor?: string;
    matSize?: string;
    imgBorder?: string;
    topBar?: React.JSX.Element;
}

type StyleBundles = {
    boothFeedStyles?: BoothFeedStyle;
}

/*
  --proji-blue: #5CE1E6;
  --proji-pink: #FF66C4;
*/

const projiWindowTopBar = <div
    style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#5CE1E6",
        border: "2px solid black",
        borderRadius: "8px 8px 0 0",
        padding: "4px 8px",
        marginBottom: 6,
        fontFamily: "monospace",
        fontSize: 14,
        position: 'absolute',
        top: '-5px',
        left: '-2px',
        width: 'calc(100% + 4px)',
        color: '#000',
    }}
>
    <span style={{ fontWeight: 'bold' }}>booth.exe</span>
    <span style={{ display: "flex", gap: 4 }}>
        <span style={{ width: 14, height: 14, marginLeft: 4, borderBottom: "2px solid black", background: "transparent" }} />
        <span style={{ width: 14, height: 14, marginLeft: 4, border: "2px solid black", borderTop: "4px solid black", background: "transparent" }} />
        <span style={{ width: 14, height: 14, marginLeft: 4, fontSize: 24, fontWeight: 'bold', display: 'flex', alignItems: 'center', lineHeight: 1, marginTop: '-1px' }}>&times;</span>
    </span>
</div>;

const streamStyleLookUp: Record<string, StyleBundles> = {
    "proji": {
        "boothFeedStyles": {
            borderRadius: '18px',
            border: '2px solid black',
            matColor: '#FF66C4',
            matSize: '32px 16px 16px 16px',
            imgBorder: '2px solid black',
            topBar: projiWindowTopBar
        }
    } 
}

export default function LookUpStyle (streamer: string, componentName: keyof StyleBundles): BoothFeedStyle | undefined {
    if (!Object.hasOwn(streamStyleLookUp, streamer)) return;
    return (streamStyleLookUp[streamer]?.[componentName]);
}