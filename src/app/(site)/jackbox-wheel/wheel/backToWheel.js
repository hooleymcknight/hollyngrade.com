const BackToWheel = (props) => {
    const isBrowser = () => typeof window !== 'undefined'; //The approach recommended by Next.js

    const scrollToTop = () => {
        if (!isBrowser()) return;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    return (
        <button className={props.className + " bento-box-compartment"} onClick={scrollToTop}>
            <span>Back to Wheel</span>
        </button>
    )
}
  
export default BackToWheel