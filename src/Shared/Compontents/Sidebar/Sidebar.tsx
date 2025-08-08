import React, { useState } from 'react';
import SiteLogo from '../../../assets/site-logo.svg';
import DashboardIcon from '../../../assets/Dashboard.svg';
import CommunityIcon from '../../../assets/Community.svg';
import ReviewsIcon from '../../../assets/Vector.svg'
import UserIcon from '../../../assets/user.svg'
import Dashboardw from '../../../assets/Dashboardw.svg'
import Userw from '../../../assets/userw.svg'
import Starw from '../../../assets/starw.svg'
import Communityw from '../../../assets/messagesw.svg'
import Chatbot from '../../../assets/chatbot img.png'
import Flash from '../../../assets/flash.svg' 

const Slidebars:React.FC = () => {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        { label: 'Dashboard', icon: DashboardIcon, hovericon: Dashboardw },
        { label: 'Care Providers', icon: UserIcon, hovericon: Userw },
        { label: 'My Reviews', icon: ReviewsIcon, hovericon: Starw },
        { label: 'Community Forum', icon: CommunityIcon, hovericon: Communityw }
    ];

    return (
        <div className="mainSidebar w-full h-screen p-6 flex flex-col justify-between">
            {/* Logo */}
            <div>
                <div className="mb-10">
                <img src={SiteLogo} alt="Site Logo" className="w-[222px] h-[59px] object-cover" />
                </div>
    
                <div >
                    <ul className="space-y-2">
                        {tabs.map((tab ,index) => (
                            <li key={index}>
                                <button
                                    onClick={() => setActiveTab(index)}
                                    className={`focus:outline-none focus:ring-0 active:outline-none active:ring-0 group flex items-center w-full px-4 py-2 rounded-[10px] text-left transition duration-200
                                        ${activeTab === index
                                            ? 'bg-[#28A2FF] text-white font-semibold'
                                            : 'text-[#252525] hover:bg-[#28A2FF] hover:text-white'
                                        }`}
                                >
                                    {tab.icon && (
                                        <div className='w-5 h-5 mr-3 relative'>
                                            {
                                            activeTab === index?(
                                                <img src={tab.hovericon} alt={`${tab.label}icon`} className='w-full h-full' />
                                            ):(
                                            <>    
                                            <img src={tab.icon} alt='icon' className="w-full h-full group-hover:hidden" />
                                            <img src={tab.hovericon} alt='icon' className="w-full h-full hidden group-hover:block" />
                                            </>
                                            )}
                                        </div>
                                    )}
                                    <span>{tab.label}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="rounded-[10px] p-4 pt-3.5 flex flex-col items-center text-center space-y-3"
                style={{background: "radial-gradient(96.35% 86.93% at 72.06% 38.43%, #023552 0%, #28A2FF 100%)"
                }}
                >
                <img
                    src={Chatbot}
                    alt=""
                    className="w-[74px] h-[51px] object-cover mb-0.5"
                />
                <h6 className="text-white text-[17px] font-semibold m-0">Unlock Premium Insights</h6>
                <p className="text-white text-[14px] mb-2">Upgrade for Advanced Filters & Provider Comparisons.</p>
                
                <button className="flex items-center justify-center gap-2 bg-black text-white rounded-[10px] w-full py-2 font-semibold">
                    <img src={Flash} alt="" className="w-4 h-4" />
                    AI Chatbot
                </button>
            </div>

        </div>
    );
};

export default Slidebars;
