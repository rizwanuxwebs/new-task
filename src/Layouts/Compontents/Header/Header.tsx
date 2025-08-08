import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import Notification from '../../../assets/notification.svg'
import User from '../../../assets/userimg.jpg'
import Arrow from '../../../assets/arrow-up.svg'
import Profile from '../../../assets/profile.svg'
import Setting from '../../../assets/setting.svg'
import Logout from '../../../assets/logout.svg'

interface Props {
    name:string;
    username: boolean;
}

const Header:React.FC = () => {

  const data: Props[] = [
    {name: 'Ethen!', username: true},
]


  const [dropdown, setdropdown] = useState(false)
  const handleDropdown = () => {
    setdropdown(!dropdown);
  };
  return (
    <div className='bg-white rounded-[10px] p-3.5 mt-2.5 flex justify-between items-center '>
      {
        data.map((item, index) =>(
            <div key={index}>
                {
                    item.username&&(
                        <h5 className='text-2xl font-bold'>👋 Welcome Back, {item.name}</h5>
                    )
                }
            </div>
        ))
      }
      <div className='flex items-center gap-4'>
        <img src={Notification} alt="" />
        <div className='flex items-center gap-2 '
        onClick={handleDropdown}>
          <img src={User} alt="" className=' rounded-full w-[46px]' />
          <div>
            <p className='font-semibold text-[14px]'>Mathew</p>
            <p className='text-[12px]'>Profile</p>
          </div>
          <img src={Arrow} alt="" />
        </div>
      </div>
      {
      dropdown&& (
        <div className='absolute right-7 top-16 bg-white shadow-lg rounded-2xl p-4 mt-3 w-[212px] gap'>
          <ul className='flex flex-col'>
            <Link to ='/'className='hover:bg-gray-100 p-2 rounded cursor-pointer flex gap-1.5'><img src={Profile} alt="Profile" />My Profile</Link>
            <Link to ='/'className='hover:bg-gray-100 p-2 rounded cursor-pointer flex gap-1.5'><img src={Setting} alt="Setting" />Setting</Link>
            <Link to ='/'className='hover:bg-gray-100 p-2 rounded cursor-pointer flex gap-1.5 border-t border-[#E9EAEB]'><img src={Logout}
             alt="Logout" />Log out</Link>
          </ul>
        </div>
      )
    }
    </div>
    
  )
}

export default Header