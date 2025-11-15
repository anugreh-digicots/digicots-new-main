


const Tag = ({ data, ...res }) => {
    console.log(data);
    return (
        <>
            <div {...res} className='w-full h-full'>
                <h1 className='text-4xl font-semibold flex gap-2'><span>{data.icon}</span> {data.number}</h1>
                <h4 className='font-semibold text-lg'>{data.h4}</h4>
            </div>
        </>
    )
}


const ServiceDetailSec4 = ({ service }) => {
    return (
        <div className=''>
            <div className='p1 px-35 flex justify-between items-start py-10 '>
                <div className='w-[30vw] space-y-2 '>
                    <h3 className='text-sm uppercase'>{service.section4.part1.left.h3}</h3>
                    <h1 className='text-4xl font-semibold '>{service.section4.part1.left.h1}</h1>
                </div>
                <div className='w-[45vw] flex gap-2'>
                    <img src={service.section4.part1.right.img1}
                        className="w-1/3 scale-75 h-auto invert dark:invert-0"
                        alt="" />
                    <img src={service.section4.part1.right.img2}
                        className="w-1/3 scale-75 h-auto invert dark:invert-0"
                        alt="" />
                    <img src={service.section4.part1.right.img3}
                        className="w-1/3 scale-75 h-auto invert dark:invert-0"
                        alt="" />
                </div>
            </div>
            <div className='p1 px-35 flex justify-between items-start py-10 '>
                <div className='w-[30vw] space-y-2 '>
                    <h3 className='text-sm uppercase'>{service.section4.part1.left.h3}</h3>
                    <h1 className='text-4xl font-semibold '>{service.section4.part1.left.h1}</h1>
                </div>
                <div className='w-[40vw] grid grid-cols-3'>
                    <div className="space-y-5 w-full">
                        <h3 className="text-sm text-zinc-500">
                            {service.section4.part2.right.p1.h3}
                        </h3>
                        <img src={service.section4.part2.right.p1.img}
                            className="w-[90px]"
                            alt="" />
                    </div>
                    <div className="space-y-5 w-full">
                        <h3 className="text-sm text-zinc-500">
                            {service.section4.part2.right.p2.h3}
                        </h3>
                        {service.section4.part2.right.p2.people.map((person, index) => (
                            <div key={index} className=" ">
                               <div className="font-semibold">- {person.name}</div>

                                {person.position}
                            </div>
                        ))}
                    </div>
                    <div className="space-y-5 w-full">
                        <h3 className="text-sm text-zinc-500">
                            {service.section4.part2.right.p3.h3}
                        </h3>
                        {service.section4.part2.right.p3.people.map((person, index) => (
                            <div key={index} className=" ">
                               <div className="font-semibold">- {person.name}</div>

                                {person.position}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ServiceDetailSec4