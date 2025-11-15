import React from 'react'
import { Link } from 'react-router-dom'

const BlogCard = ({ blog }) => {
    return (
        <Link to={`/blogs/${blog.id}`} className="group cursor-pointer pointer-events-auto relative z-20">
            <div className="flex flex-col xl:flex-row xl:gap-4 gap-10 xl:p-4 rounded-lg xl:items-center transition-colors duration-200">
                {/* Left: Image */}
                <div className="flex-shrink-0">
                    <div className="xl:h-40 overflow-hidden ">
                        <img
                            src={blog.image}
                            alt={blog.title}
                            className="w-full h-full object-cover xl:scale-[.7]"
                        />
                    </div>
                </div>

                {/* Right: Content */}
                <div className="flex-1 flex flex-col justify-between h-35">
                    <div>
                        {/* Category */}
                        <div className="text-base font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                            {blog.category}
                        </div>

                        {/* Title */}
                        <h3 className="text-2xl text-zinc-900 dark:text-white leading-tight w-[90%] transition-colors">
                            {blog.title}
                        </h3>
                    </div>

                    {/* Meta */}
                    <div className="text-base text-zinc-500 dark:text-zinc-400">
                        {blog.date} • {blog.readTime}
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default BlogCard