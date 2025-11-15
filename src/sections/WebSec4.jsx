import React, { useState } from 'react';

const tabsData = [
    {
        key: 'industriaTurismo',
        label: 'Industria Turismo',
        logo: 'https://flamingo-agency.com/wp-content/uploads/2024/08/logo-quiero-viajes.png', // Replace with actual logo path
        title: 'Quiero Viajes',
        description: 'Tourism company dedicated to the sale of airline tickets.',
        websiteApiProgress: 99,
        steps: [
            {
                icon: '🎯',
                title: 'Details of the case',
                description: 'Jason contacted us to say that he was currently keeping sales and customer tracking information in an Excel template full of formulas and conditions, and that this working model was causing problems in tracking and creating long delays in searching for information.'
            },
            {
                icon: '🔗',
                title: 'Opportunity',
                description: 'We saw a clear opportunity to improve and streamline the process of uploading and tracking relevant data as well as the possibility to present customised reports on costs and commissions per sale.'
            },
            {
                icon: '✅',
                title: 'Implemented Solution',
                description: 'A custom-developed 100% web system was created with the ability to access from multiple devices, unlike Excel which required remote access to a specific computer. The web-based system was customised to adapt each data field to the client\'s needs for quick searches of relevant information as well as the visualisation of reports in real time.'
            }
        ]
    },
    {
        key: 'industriaVeterinaria',
        label: 'Industrias Veterinaria',
        logo: 'https://flamingo-agency.com/wp-content/uploads/2024/08/logo-centropet-1.png',
        title: 'VetCare Solutions',
        description: 'Veterinary clinic management system for pet healthcare.',
        websiteApiProgress: 99,
        steps: [
            {
                icon: '🎯',
                title: 'Details of the case',
                description: 'The veterinary clinic was managing patient records and appointments using paper-based systems, causing inefficiencies in scheduling and patient history tracking.'
            },
            {
                icon: '🔗',
                title: 'Opportunity',
                description: 'We identified an opportunity to digitize the entire patient management process and create automated appointment scheduling with integrated billing systems.'
            },
            {
                icon: '✅',
                title: 'Implemented Solution',
                description: 'Developed a comprehensive veterinary management platform with patient records, appointment scheduling, inventory management, and automated billing integrated into one seamless web application.'
            }
        ]
    },
    {
        key: 'industriaComercial',
        label: 'Industrias Comercial',
        logo: 'https://flamingo-agency.com/wp-content/uploads/2024/08/logo-sika.png',
        title: 'Comercial Enterprise',
        description: 'Retail and commercial business management platform.',
        websiteApiProgress: 99,
        steps: [
            {
                icon: '🎯',
                title: 'Details of the case',
                description: 'The commercial enterprise was using multiple disconnected systems for inventory, sales, and customer management, leading to data inconsistencies and reporting delays.'
            },
            {
                icon: '🔗',
                title: 'Opportunity',
                description: 'We saw the potential to integrate all business processes into a unified platform that would provide real-time insights and streamline operations across departments.'
            },
            {
                icon: '✅',
                title: 'Implemented Solution',
                description: 'Created an integrated business management system that connects inventory, sales, CRM, and analytics in a single platform with real-time dashboards and automated reporting.'
            }
        ]
    },
    {
        key: 'industriaImportaciones',
        label: 'Industria Importaciones',
        logo: 'https://flamingo-agency.com/wp-content/uploads/2024/09/trade-market-logo-1.png',
        title: 'Global Import Co.',
        description: 'International trade and import logistics management.',
        websiteApiProgress: 99,
        steps: [
            {
                icon: '🎯',
                title: 'Details of the case',
                description: 'The import company was tracking shipments and customs documentation manually, resulting in delays, errors, and compliance issues with international trade regulations.'
            },
            {
                icon: '🔗',
                title: 'Opportunity',
                description: 'We recognized the need for an automated system that could track shipments in real-time, manage customs documentation, and ensure compliance with international trade requirements.'
            },
            {
                icon: '✅',
                title: 'Implemented Solution',
                description: 'Built a comprehensive import management system with real-time shipment tracking, automated customs documentation, compliance monitoring, and integrated financial reporting.'
            }
        ]
    },
    {
        key: 'industriaInmobiliaria',
        label: 'Industria Inmobiliaria',
        logo: 'https://flamingo-agency.com/wp-content/uploads/2024/08/logo-waloro.png',
        title: 'Real Estate Pro',
        description: 'Property management and real estate sales platform.',
        websiteApiProgress: 99,
        steps: [
            {
                icon: '🎯',
                title: 'Details of the case',
                description: 'The real estate agency was managing property listings, client communications, and sales processes using outdated software that limited their ability to provide modern customer experiences.'
            },
            {
                icon: '🔗',
                title: 'Opportunity',
                description: 'We identified an opportunity to create a modern, mobile-friendly platform that would enhance client interactions and streamline the entire property sales process.'
            },
            {
                icon: '✅',
                title: 'Implemented Solution',
                description: 'Developed a comprehensive real estate platform with virtual property tours, automated client matching, integrated communication tools, and advanced analytics for market insights.'
            }
        ]
    }
];

const TabsUI = () => {
    const [selectedTab, setSelectedTab] = useState('industriaTurismo');
    const [isTransitioning, setIsTransitioning] = useState(false);

    const currentTabData = tabsData.find(tab => tab.key === selectedTab);

    const handleTabChange = (newTabKey) => {
        if (newTabKey === selectedTab) return;

        setIsTransitioning(true);

        // Add a small delay to allow fade-out animation
        setTimeout(() => {
            setSelectedTab(newTabKey);
            setIsTransitioning(false);
        }, 500); // Half of the transition duration
    };

    return (
        <div className="min-h-screen dark:text-white pointer-events-auto mt-8 sm:mt-15">
            {/* Navigation Tabs */}
            <nav className="px-2 sm:px-8 py-0 flex items-center w-full mx-auto overflow-x-auto">
                <div className="flex mx-auto text-center min-w-max">
                    {tabsData.map(tab => (
                        <button
                            key={tab.key}
                            className={`px-3 sm:px-6 py-3 sm:py-4 text-sm sm:text-lg font-medium transition-all cursor-pointer duration-300 border-b-2 whitespace-nowrap transform hover:scale-105 ${selectedTab === tab.key
                                    ? 'dark:text-white dark:border-white'
                                    : 'dark:text-gray-300 border-transparent dark:hover:text-white'
                                }`}
                            onClick={() => handleTabChange(tab.key)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </nav>

            {/* Main Content with Animation Container */}
            <div className={`transition-all duration-300 ease-in-out ${isTransitioning ? 'opacity-0 transform translate-y-4' : 'opacity-100 transform translate-y-0'
                }`}>
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-12 py-4 sm:py-8 mx-auto mt-2 px-4 sm:px-0">
                    {/* Left Side - Company Info */}
                    <div className="dark:bg-zinc-800 bg-white h-fit pb-8 sm:pb-14 rounded-xl p-6 sm:p-12 lg:p-18 w-full lg:w-[30vw] flex flex-col items-center text-center shrink-0 transform transition-all duration-300 ">
                        {/* Logo Container */}
                        <div className="w-[60%] sm:w-[70%] h-fit flex items-center justify-center mb-4 sm:mb-6 overflow-hidden">
                            <img
                                src={currentTabData.logo}
                                alt={currentTabData.title}
                                className="w-full object-contain transition-transform duration-300 "
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'block';
                                }}
                            />
                        </div>

                        <h2 className="text-lg sm:text-xl lg:text-md dark:text-white mb-6 sm:mb-10 transition-all duration-300">
                            {currentTabData.title}
                        </h2>
                        <p className="dark:text-gray-300 text-base sm:text-lg font-medium leading-relaxed mb-6 sm:mb-8 transition-all duration-300">
                            {currentTabData.description}
                        </p>

                        {/* Progress Section */}
                        <div className="w-full pt-4 sm:pt-6 border-t dark:border-zinc-500 border-zinc-300">
                            <div className="flex justify-between items-center mb-2 relative w-full">
                                <span className="text-base sm:text-lg font-bold dark:text-white">Website & API</span>

                                <div style={{ left: `calc(${currentTabData.websiteApiProgress}% - 1.5rem)` }} className="absolute top-[5%] flex justify-end items-center ">
                                    <span className="text-xs sm:text-sm font-bold dark:text-white dark:bg-zinc-800 bg-zinc-200 py-[2px] px-2 rounded-xl">
                                        {currentTabData.websiteApiProgress}%
                                    </span>
                                </div>
                            </div>
                            <div className="w-full h-2 dark:bg-gray-600 bg-zinc-300 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-[#D70A31] to-[#7945DB] transition-all duration-700 ease-out"
                                    style={{ width: `${currentTabData.websiteApiProgress}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Steps Content */}
                    <div className="flex-1 space-y-6 sm:space-y-8 text-center xl:text-left">
                        {currentTabData.steps.map((step, index) => (
                            <div
                                key={index}
                                className={`flex gap-4 sm:gap-6 flex-col items-start transform transition-all duration-300  ${isTransitioning
                                        ? 'opacity-0 translate-x-4'
                                        : 'opacity-100 translate-x-0'
                                    }`}
                                style={{
                                    transitionDelay: isTransitioning ? '0ms' : `${index * 100}ms`
                                }}
                            >
                                {/* Step Icon and Number */}
                                <div className="flex flex-col items-center shrink-0 w-full xl:w-fit">
                                    <div className="w-12 h-12 sm:w-15 sm:h-15 border dark:border-zinc-200 border-zinc-400 rounded-full flex items-center justify-center text-base sm:text-lg mb-2 transition-all duration-300 ">
                                        {step.icon}
                                    </div>
                                </div>

                                {/* Step Content */}
                                <div className="flex-1">
                                    <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 dark:text-white transition-colors duration-300 ">
                                        {index + 1}. {step.title}
                                    </h3>
                                    <p className="dark:text-gray-300 leading-relaxed text-base sm:text-lg transition-colors duration-300 ">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};






export const WebSec4 = () => {
    return (
        <div className='min-h-screen px-10 xl:px-35 relative z-10 py-10 sm:py-20 pt-5 dark:bg-zinc-900 bg-zinc-100 '>
            <h3 className='text-xs sm:text-sm text-zinc-500 font-semibold uppercase text-center'>CASE STUDIES</h3>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 tracking-tighter text-center px-4">
                What can we do? <br />
                <span className='flex flex-col sm:flex-row items-center gap-2 sm:gap-5 text-center justify-center mt-2'>
                    Watch and learn
                    <img src="https://flamingo-agency.com/wp-content/uploads/2024/08/512-4-1.gif" className='w-10 sm:w-12 md:w-15' alt="" />
                </span>
            </h1>

            <TabsUI />

        </div>
    )
}
