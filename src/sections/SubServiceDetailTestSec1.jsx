import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useLoading } from '../context/LoadingContext'

const SubServiceDetailTestSec1 = () => {
    const leftCardRef = useRef(null)
    const rightCardRef = useRef(null)
    const containerRef = useRef(null)
    const bgImgRef = useRef(null)
    const { isLoading } = useLoading();

    console.log(isLoading);

    useEffect(() => {
        // Set initial state: cards off-screen and rotation 0
        gsap.set(leftCardRef.current, { x: '-120%', rotate: 0, opacity: 0 })
        gsap.set(rightCardRef.current, { x: '120%', rotate: 0, opacity: 0 })

        // Animate in on mount: slide into view and tilt slightly
        const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.2 } })
        // tl.to(leftCardRef.current, { x: 0, opacity: 1, rotate: 16 }, 0)
        //     .to(rightCardRef.current, { x: 0, opacity: 1, rotate: -16 }, 0.1)

        return () => {
            tl.kill()
        }
    }, [isLoading])

    // Subtle continuous drift of background image (low range x/y)
    useEffect(() => {
        if (!bgImgRef.current) return
        const xTween = gsap.to(bgImgRef.current, {
            x: "10%", // px
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        })
        const yTween = gsap.to(bgImgRef.current, {
            y: "10%", // px
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        })
        return () => {
            xTween.kill()
            yTween.kill()
        }
    }, [])

    return (
        <section
            className="relative overflow-hidden min-h-screen w-full py-40 flex items-center justify-center "
        >
            <div
                className="section hidden xl:block h-screen w-full absolute top-0 left-0 right-0 z-20 "
            >
                {/* SVG Text Mask Implementation */}
                <div className="relative w-full h-full">

                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 scale-[1.5] h-screen w-screen bg-zinc-400">
                        <img ref={bgImgRef} src="new-final-data/sections/13.webp" style={{ willChange: 'transform' }} alt="" />
                    </div>
                    <div className="absolute h-[10vh] z-20">
                        <img src="new-final-data/sections/68.webp" className='' alt="" />
                    </div>
                    {/* Desktop SVG */}
                    <svg
                        className=" pointer-events-none h-screen w-screen relative z-10 hidden"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 1920 1080"
                        preserveAspectRatio="xMidYMid slice"
                    >
                        <defs>
                            <mask id="text-mask-desktop" maskUnits="userSpaceOnUse">
                                <rect width="100%" height="100%" fill="white" />
                                <text
                                    x="960"
                                    y="420"
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                    fill="black"
                                    fontSize="180"
                                    fontFamily="Arial, sans-serif"
                                    fontWeight="900"
                                    letterSpacing="-.05em"
                                >
                                   WEB DESIGN & 
                                </text>
                                <text
                                    x="960"
                                    y="580"
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                    fill="black"
                                    fontSize="180"
                                    fontFamily="Arial, sans-serif"
                                    fontWeight="900"
                                    letterSpacing="-.05em"
                                >
                                     DEVELOPMENT
                                </text>
                            </mask>
                        </defs>
                        {/* Overlay with text cut out - changes color based on theme */}
                        <rect
                            width="100%"
                            height="100%"
                            fill="currentColor"
                            mask="url(#text-mask-desktop)"
                            className="text-white dark:text-black"
                        />
                    </svg>

                    <div className="text-zinc-800 dark:text-zinc-200 text-center font-semibold text-2xl 2xl:text-3xl absolute bottom-25 w-full">
                        Driven by Innovation, Powered by Creativity/ Transforming <br /> Ideas into Measurable Outcomes
                    </div>
                </div>
            </div>

            {/* center content */}
            {/* <div className=" text-center px-6 scale-[1.4]">
                <h1 className="text-4xl md:text-5xl font-semibold xl:text-7xl leading-[1.1] text-black dark:text-white">
                    WEB DESIGN & <br /> DEVELOPMENT
                </h1>
                <p className="mt-5 text-sm md:text-base text-zinc-700 dark:text-zinc-300 max-w-3xl mx-auto">
                    Crafting fast, beautiful, and conversion–ready websites that elevate your brand online
                </p>
            </div> */}

            {/* side cards */}
            <div className="absolute inset-0 z-0">
                {/* left card */}
                <div
                    ref={leftCardRef}
                    className="absolute -left-20 md:-left-10 top-1/2 -translate-y-1/2 w-48 md:w-64 h-64 md:h-80 rounded-lg shadow-2xl shadow-black/40 dark:shadow-black/60 rotate-0 origin-center"
                    style={{
                        background: 'linear-gradient(180deg, #A855F7 0%, #9b5cf6 60%, #ffffff 60%, #ffffff 100%)'
                    }}
                >
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-white dark:bg-zinc-900 rounded-b-lg p-4" >
                        <h1>
                            Heading
                        </h1>
                        <p>Description for left card</p>
                    </div>
                </div>

                {/* right card */}
                <div
                    ref={rightCardRef}
                    className="absolute -right-20 md:-right-10 top-1/2 -translate-y-1/2 w-48 md:w-64 h-64 md:h-80 rounded-lg shadow-2xl shadow-black/40 dark:shadow-black/60 rotate-0 origin-center"
                    style={{
                        background: 'linear-gradient(180deg, #A855F7 0%, #9b5cf6 60%, #ffffff 60%, #ffffff 100%)'
                    }}
                >
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-white dark:bg-zinc-900 rounded-b-lg p-4" >
                        <h1>
                            Heading
                        </h1>
                        <p>Description for right card</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SubServiceDetailTestSec1