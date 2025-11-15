import React from 'react'
import BlogsSection1 from '../sections/BlogsSection1'
import BlogCard from '../components/BlogCard'


const blogData = [
    {
        id: 1,
        image: "https://leo9studio.com/blog/wp-content/uploads/2025/08/Zomato%E2%80%99s-Behavioral-UI-UX-Design.png",
        category: "Case Studies",
        title: "How Zomato's Behavioral UI UX Design Transformed Through Market Research",
        date: "August 7, 2025",
        readTime: "5 min read"
    },
    {
        id: 2,
        image: "https://leo9studio.com/blog/wp-content/uploads/2025/08/Zomato%E2%80%99s-Behavioral-UI-UX-Design.png",
        category: "Case Studies",
        title: "How Zomato's Behavioral UI UX Design Transformed Through Market Research",
        date: "August 7, 2025",
        readTime: "5 min read"
    },
]


const Blogs = () => {
    return (
        <div className='xl:min-h-screen dark:bg-black bg-white text-black dark:text-white py-20 xl:px-35 px-10'>
            <BlogsSection1 />
            
            {/* Blog Cards Grid */}
            <div className="mt-10">
                {/* <h2 className="text-3xl font-bold mb-8 text-center">Latest Articles</h2> */}
                <div className="flex flex-col gap-15 xl:gap-4">
                    {blogData.map((blog) => (
                        <BlogCard key={blog.id} blog={blog} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Blogs