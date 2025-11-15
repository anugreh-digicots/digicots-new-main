

const ServiceDetailSec2 = ({ service }) => {


    return (
        <div className='px-35 '>
            <div className="space-y-10">
                <img src={service?.section2?.img1} alt="Image 1" className="w-full h-auto object-cover rounded-lg" />
                <img src={service?.section2?.img2} alt="Image 2" className="w-full h-auto object-cover rounded-lg" />
            </div>

        </div >
    )
}

export default ServiceDetailSec2