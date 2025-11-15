import React from 'react'

const BlogsSection1 = () => {
    // Placeholder data; replace imageSrc with your actual image URL
    const imageSrc = "https://leo9studio.com/blog/wp-content/uploads/2025/08/How-AI-is-Redefining-Design-Branding-Development-What%E2%80%99s-Next....png";

    return (
        <section className="w-full py-10 flex justify-center gap-26 items-center relative flex-col xl:flex-row z-20">

            {/* Left: Image */}
            <div className="xl:w-[30vw]">
                <div className="h-auto w-full overflow-hidden ">
                    {/* eslint-disable-next-line jsx-a11y/img-redundant-alt */}
                    <img
                        src={imageSrc}
                        alt="Blog illustrative image"
                        className="h-full w-full object-cover dark:invert"
                    />
                </div>
            </div>

            {/* Right: Content */}
            <div className="xl:w-[40vw]">
                {/* Category */}
                <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-4">
                    Design Psychology
                </div>

                {/* Title */}
                <h1 className="xl:text-5xl text-4xl leading-[1.1] tracking-tight text-zinc-900 dark:text-white">
                    How AI is Redefining Design,
                    <br className="hidden md:block" /> Branding & Development &
                    <br className="hidden md:block" /> What’s Next
                </h1>

                {/* Excerpt */}
                <p className="mt-5 text-base text-zinc-600 dark:text-zinc-300">
                    AI is redefining design, branding, and development. Learn how AI is shifting
                    workflows from automation to partnership, creating smarter, more efficient
                    processes.
                </p>

                {/* Meta */}
                <div className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
                    August 18, 2025 • 3 min read
                </div>
            </div>
        </section>
    )
}

export default BlogsSection1