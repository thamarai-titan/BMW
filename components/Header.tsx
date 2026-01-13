'use client'
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger)
export default function Header() {
    const videoRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLElement>(null);

    useGSAP(()=>{
   gsap.fromTo(
    textRef.current,
    {
      yPercent: 50,
    },
    {
      yPercent: -100,
      ease: "none",
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    }
  );
  gsap.to(videoRef.current, {
    yPercent: 50, 
    ease: "none",
    scrollTrigger: {
      trigger: triggerRef.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
    },[])


    return (
        <>
            <section ref={triggerRef} className="relative overflow-hidden h-screen flex items-end justify-center">
                <div className="absolute inset-0 z-0 overflow-hidden" ref={videoRef}>
                    <video
                        src="/videos/header-bmw.mp4"
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover filter brightness-50 contrast-120"
                    ></video>
                </div>
                <div className="relative z-30 w-[90%] h-screen flex justify-start items-end pb-[15vh]">
                    <div className="w-2xl leading-none" ref={textRef}>
                        <h1 className="text-white font-bold text-[clamp(2rem,5vw,4rem)]">THE EQUIPMENT YOU WANT FOR INTENSE EMOTIONS.</h1>  
                        <div className="text-white pt-10">
                            <h4 className="text-xl">Get the power machine</h4>
                            <p className="font-light pt-3">price at *******</p>
                        </div>
                    </div>
                </div>

            </section>
        </>
    );
}