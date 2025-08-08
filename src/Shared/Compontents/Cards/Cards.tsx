import React from 'react'
import Search from '../../../assets/Searchp.svg'
import BgHouse from '../../../assets/bgimage.png'
import BtnImage from '../../../assets/add-circle.svg'


interface CardsProps{
    title: string;
    content:string;
    icon: string;
    borderColor: string
}
const Cards:React.FC = () => {

    const data: CardsProps[] = [
        {
            title: '40',
            content: 'Total Care Providers Listing',
            icon: Search,
            borderColor: '#9747FF'
        },
        {
            title: '25',
            content: 'Total Reviews Written',
            icon: Search,
            borderColor: '#52C343'
        },
        {
            title: '4.6',
            content: 'Average Rating Given',
            icon: Search,
            borderColor: '#F98A17'
        }
    ]
    return (
        <div className="gap-4  mt-[13px] flex">
            {data.map((item, index) => (
                <div
                    key={index}
                    className="flex p-2.5 rounded-lg bg-white"
                >
                    <div style={{ borderLeft: `4px solid ${item.borderColor || '#E5E7EB'}` }} className="pl-2 flex flex-col justify-center">
                        <div className="text-[45px] font-bold leading-8 mb-4">{item.title}</div>
                        <div className="text-[17px] text-[#171c26b3] w-34 font-bold leading-[22px]">{item.content}</div>
                    </div>
                    <div>
                        <img src={item.icon} alt='' className="w-[50px]" />
                    </div>
                </div>
            ))}
 
            <div className="w-[392px] rounded-[10px] px-[16px] py-[20px] bg-cover bg-center" style={{ backgroundImage: `url(${BgHouse})` }}>
                <div className="w-[50%]">
                    <h3 className='text-[17px] text-white mb-2'>Tell us what you liked or didn’t like</h3>
                    <button className="flex items-center justify-center gap-2 px-4 py-2 h-[42px] bg-[#28A2FF] text-white rounded-lg w-[139px] cursor-pointer ">
                        <img src={BtnImage} />
                        <span>AI Chatbot</span>
 
                    </button>
                </div>
            </div>
        </div>
 
  )
}

export default Cards
