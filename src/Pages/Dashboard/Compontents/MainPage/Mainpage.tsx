import React, { useState } from 'react'
import User from '../../../../assets/userimg.jpg'
import Dots from '../../../../assets/dots.svg'
import BlackStar from '../../../../assets/starblack.svg'
import YellowStar from '../../../../assets/staryellow.svg'
interface ProviderData{
        userImage: string;
        userName: string;
        userMail: string;
        date: string;
        rating: number;
        specialization: string;
        address: string;
        action:string
}
const MainPage:React.FC = () => {

    const [dropdownVisible, setDropdownVisible] = useState<number | null>(null);

  const Providers: ProviderData[] = [
  {
        userImage: User,
        userName: 'Mayo Clinic',
        userMail: 'contact@mayoclinic.org',

        date: '9/4/12',
        rating: 4, 
        specialization: 'Elderly care',
        address: '📍200 1st St SW, Rochester',
        action: Dots
  },
  {
        userImage: User,
        userName: 'Cleveland Clinic',
        userMail: 'contact@mayoclinic.org',

        date: '9/4/12',
        rating: 5, 
        specialization: 'Elderly care',
        address: '📍200 1st St SW, Rochester',
        action: Dots
  },
  {
        userImage: User,
        userName: 'Johns Hopkins Hospital',
        userMail: 'contact@mayoclinic.org',

        date: '9/4/12',
        rating: 5, 
        specialization: 'Elderly care',
        address: '📍200 1st St SW, Rochester',
        action: Dots
  },
  {
        userImage: User,
        userName: 'Cedars-Sinai Medical Center',
        userMail: 'contact@mayoclinic.org',

        date: '9/4/12',
        rating: 5, 
        specialization: 'Elderly care',
        address: '📍200 1st St SW, Rochester',
        action: Dots
  },
  {
        userImage: User,
        userName: 'Cedars-Sinai Medical Center',
        userMail: 'contact@mayoclinic.org',

        date: '9/4/12',
        rating: 5, 
        specialization: 'Elderly care',
        address: '📍200 1st St SW, Rochester',
        action: Dots
  }
];

  return (
  
        <div className='bg-white p-6'>
            <table className='w-full text-left'>
                <thead className='bg-[#F1EFFA] rounded-tl-sm rounded-tr-sm'>
                    <tr>
                        <th className='py-3.5 pl-5'><input type="checkbox" /></th>
                        <th className='py-3.5'>Provider’s Name</th>
                        <th className='py-3.5'>Date</th>
                        <th className='py-3.5'>Rating</th>
                        <th className='py-3.5'>Specialization</th>
                        <th className='py-3.5'>Location</th>
                        <th className='py-3.5 text-center pr-2'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        Providers.map((item ,index) => (
                        <tr key={index} className='border-b border-[#2525251A]'>
                            <td className='pl-5'><input type="checkbox" /></td>
                            <td className='py-3.5 '>
                                <div className='flex gap-2.5 items-center '>
                                    <div className='w-9'>
                                        <img src={item.userImage} alt="" className='rounded-full w-full' />
                                    </div>
                                    <div>
                                        <p className='font-medium'>{item.userName}</p>
                                        <p className='text-[12px]'>{item.userMail}</p>
                                    </div>
                                </div>
                            </td>
                            <td className='py-3.5'>
                                {item.date}
                            </td>
                            <td className='px-3.5'>
                                {[...Array(5)].map((_, i) => (
                                    <img
                                    key={i}
                                    src={i < item.rating ? YellowStar : BlackStar}
                                    alt="star"
                                    className="w-4 h-4 inline-block mr-1"
                                    />
                                ))}
                            </td>

                            <td className='py-3.5'>
                                {item.specialization}
                            </td>
                            <td className='py-3.5'>
                                {item.address}
                            </td>
                            <td  className='flex justify-center py-3.5 pr-2 relative'>
                                <img src={item.action} alt="" onClick={() => setDropdownVisible((prev) => (prev === index ? null : index))}/>
                                {/* Dropdown menu */}
                            {dropdownVisible === index && (
                                <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-md z-10">
                                <button className="w-full text-left px-4 py-2 hover:bg-gray-100">Edit Review</button>
                                <button className="w-full text-left px-4 py-2 hover:bg-gray-100">Delete Review</button>
                                </div>
                            )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    
  )
}

export default MainPage
