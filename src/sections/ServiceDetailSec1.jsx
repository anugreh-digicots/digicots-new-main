

const ServiceDetailSec1 = ({service}) => {

    return (
        <div className='py-10 pb-30 px-35 flex justify-between gap-30 items-start'>
            <div>
                <div className="mb-2 flex items-center gap-2 text-base font-semibold">
                    <span>Home</span>
                    <span className="text-[#EE005B] text-xl font-bold">•</span>
                    <span className="font-semibold ">{service?.date}</span>
                </div>
                <h1 className="text-6xl font-bold  mb-6">{service?.section1?.left?.title}</h1>
                <p className="text-lg  leading-relaxed max-w-2xl">
                    {service?.section1?.left?.description}
                </p>
            </div>

            <div className='space-y-4'>
                <h3 className='font-semibold'>{service?.section1?.right?.h3}</h3>
                <p className='font-semibold'>{service?.section1?.right?.p}</p>
                <div className="grid grid-cols-3 gap-5">
                    {service?.section1?.right?.cards.map((card, index) => (
                        <div key={index} className="border-t pt-4 border-zinc-400">
                            <h4 className="font-semibold">{card.title}</h4>
                            <p>{card.description}</p>
                        </div>
                    ))}
                </div>
            </div>

        </div >
    )
}

export default ServiceDetailSec1