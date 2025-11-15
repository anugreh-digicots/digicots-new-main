import { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';

const ContactSection2 = ({ setPopActive }) => {

     const initFormData = {
    Full_Name: "",
    Company_Name: "",
    email: "",
    // countryCode: "",
    Contact_Number: "",
  };


    
  const [formData, setFormData] = useState(initFormData);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);


     const validateForm = () => {
    const requiredFields = [
      "Full_Name",
      "Company_Name",
      "email",
      "Contact_Number",
    ];

    for (const field of requiredFields) {
      if (!formData[field] || formData[field].trim() === "") {
        const formattedField = field
          .replace(/([A-Z])/g, " $1") // Add space before capital letters
          .replace("_", " ") // In case there's any underscore
          .replace(/\b\w/g, (l) => l.toUpperCase()); // Capitalize each word
        return `❌ Please fill out "${formattedField}"`;
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      return "❌ Please enter a valid email address.";
    }

    return null;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const error = validateForm();
      if (error) {
        setMessage(error);
        return;
      }

      const response = await fetch(
        "https://formsubmit.co/ajax/Dominance@digicots.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const result = await response.json();
      if (result) {
        setPopActive(true);
        setFormData(initFormData);
      }
    } catch (err) {
      setMessage("❌ Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };


    return (
        <div className='flex px-35 items-center h-fit justify-between dark:text-white py-20 pointer-events-auto gap-10'>
            <div className='w-[40vw] '>
                <div className="flex justify-center items-center ">
                    {/* <Lottie animationData={animationData} loop autoplay style={{ width: "40vw", height: "40vw" }} /> */}
                    <img src="/new-final-data/branding-page/WOLFFF.webp" style={{ width: "40vw" }} alt="" />
                </div>
            </div>
            <div className=' w-[40vw] space-y-5 '>

                {/* Right - Form */}
                <div
                    className=" w-full"
                >
                    <form
                        onSubmit={handleSubmit}
                        className=""
                    >
                        <input type="hidden" name="_captcha" value="false" />
                        <input type="hidden" name="_template" value="table" />
                        <div
                        >
                            <Input
                                value={formData.Full_Name}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        Full_Name: e.target.value,
                                    }))
                                }
                                type="text"
                                placeholder="Full Name"
                                // className="  p-4 text-md rounded-[999px] sm:px-10 w-full focus:outline-none text-white raleway pointer-events-auto border border-zinc-600 "
                                name="Full_Name"
                            />
                        </div>
                        <div
                        >
                            <Input
                                value={formData.Company_Name}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        Company_Name: e.target.value,
                                    }))
                                }
                                type="text"
                                placeholder="Company Name"
                                // className=" p-4 text-md rounded-[999px] sm:px-10 w-full focus:outline-none text-white raleway pointer-events-auto border border-zinc-600 "
                                name="Company_Name"
                            />
                        </div>
                        <div
                        >
                            <Input
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                                }
                                type="email"
                                placeholder="Email Address"
                                // className=" text-white  p-4 text-md rounded-[999px] sm:px-10 w-full focus:outline-none raleway pointer-events-auto border border-zinc-600 "
                                name="email"
                            />
                        </div>
                        <div className="flex">
                            <Input
                                type="text"
                                value={formData.Contact_Number}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        Contact_Number: e.target.value,
                                    }))
                                }
                                placeholder="Contact Number"
                                // className=" text-white  p-4 text-md w-full rounded-[999px] sm:px-10 focus:outline-none raleway pointer-events-auto border border-zinc-600 "
                                name="Contact_Number"
                            />
                        </div>
                        <div
                            className="w-full md:col-span-2 pointer-events-auto"
                        >
                            <Button className="relative z-[11] w-full">
                                {loading ? "Submitting..." : "Let's Talk about the Future"}
                            </Button>
                        </div>
                    </form>
                    {message && (
                        <p className="text-sm text-white mt-2 font-semibold">
                            {message}
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}


export default ContactSection2;