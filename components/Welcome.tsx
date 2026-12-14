'use client';
import { useEffect, useState } from 'react';
export default function Welcome() {
    const [show, setShow] = useState(false);
    const [leaving, setLeaving] = useState(false);
    useEffect(() => {
        if (sessionStorage.getItem('intro-v3'))
            return;
        setShow(true);
        const timer = setTimeout(() => setLeaving(true), 4200);
        return () => clearTimeout(timer);
    }, []);
    useEffect(() => {
        if (!leaving)
            return;
        const timer = setTimeout(() => {
            sessionStorage.setItem('intro-v3', '1');
            setShow(false);
        }, 750);
        return () => clearTimeout(timer);
    }, [leaving]);
    if (!show)
        return null;
    return (<div className={`intro ${leaving ? 'intro-exit' : ''}`} role="dialog" aria-label="Welcome to Find My Home" onKeyDown={e => { if (e.key === 'Escape')
        setLeaving(true); }}>
      <div className="intro-inner">
        <div className="intro-top"><span>AN INDEPENDENT DEVELOPMENT STUDY</span><span>DEHRADUN / 01</span></div>
        <div className="intro-rule"/>
        <div className="intro-mask"><h2>Hello,</h2></div>
        <div className="intro-mask second"><h2>GharPadharo <em>Team.</em></h2></div>
        <div className="intro-underline"/>
        <p className="intro-copy">Here’s my take on your assignment.<br />A little creativity. A place called home.</p>
        <small className="intro-credit">FIND MY HOME &nbsp; / &nbsp; ARYAN SRIVASTAVA</small>
      </div>
      <button className="intro-skip" autoFocus onClick={() => setLeaving(true)}>Enter website <span>↗</span></button>
      <div className="intro-progress" aria-hidden="true"/>
    </div>);
}
