


const Tag = ({data, ...res}) => {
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


const ServiceDetailSec3 = ({ service }) => {
  return (
    <div className=''>
      <div className='p1 px-35 flex justify-between items-start py-10 '>
        <div className='w-[30vw] space-y-2 '>
          <h3 className='text-sm uppercase'>{service.section3.part1.left.h3}</h3>
          <h1 className='text-4xl font-semibold '>{service.section3.part1.left.h1}</h1>
        </div>
        <div className='text-md w-[35vw]'>
          <p>{service.section3.part1.right.p}</p>
        </div>
      </div>
      <div className='bg-zinc-100 dark:bg-zinc-900 px-35'>
        <div className='p2 flex justify-between items-start py-10 '>
          <div className='w-[30vw] space-y-2 '>
            <h3 className='text-sm uppercase'>{service.section3.part2.left.h3}</h3>
            <h1 className='text-4xl font-semibold '>{service.section3.part2.left.h1}</h1>
          </div>
          <div className='text-md w-[35vw]'>
            <p>{service.section3.part2.right.p}</p>
          </div>
        </div>
        <div className='w-full h-auto grid grid-cols-3 gap-2 pb-10'>
          <img src={service.section3.part3.img1} className='w-full h-auto bg-cover' alt="" />
          <img src={service.section3.part3.img2} className='w-full h-auto bg-cover' alt="" />
          <img src={service.section3.part3.img3} className='w-full h-auto bg-cover' alt="" />
        </div>

        <div className="w-full flex h-full justify-between items-start py-10 ">
          <div className='w-[45%]'>
            <p className='text-lg'>
              {service.section3.part4.left.p}
            </p>
          </div>
          <div className='w-[45%] space-y-6'>
            <div className="w-[70%]">
              <div className="flex justify-between items-center mb-2 relative w-full">
                <span className="text-lg font-bold dark:text-white">{service.section3.part4.right.h3}</span>

                <div style={{ left: `calc(${100}% - 1.5rem)` }} className="absolute top-[5%] flex justify-end items-center ">
                  <span className="text-sm font-bold dark:text-white dark:bg-zinc-800 bg-zinc-200 py-[2px]  px-2 rounded-xl">
                    {100}%
                  </span>
                </div>
              </div>
              <div className="w-full h-2 dark:bg-gray-600 bg-zinc-300 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D70A31] to-[#7945DB] transition-all duration-700 ease-out"
                  style={{ width: `${100}%` }}
                ></div>
              </div>
            </div>
            <div className='w-[90%] grid grid-cols-2'>
                {
                  service.section3.part4.right.tags.map((tag, index) => (
                    <Tag data={tag} key={index} />
                  ))
                }
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceDetailSec3