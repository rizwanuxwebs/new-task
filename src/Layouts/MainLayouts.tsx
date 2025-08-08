import React, { type ReactNode } from 'react'
import Header from './Compontents/Header/Header';
import Cards from '../Shared/Compontents/Cards/Cards';
import Providers from '../Shared/Compontents/Providers/Providers';
import Sidebar from '../Shared/Compontents/Sidebar/Sidebar';
interface layout{
    children: ReactNode;
}


const MainLayout: React.FC<layout> = ({children}) => {
    return (
        <div className='flex pr-6 '>
            <div className='w-[20%]'><Sidebar /></div>
            
            <div className='w-[80%]'>
                <Header />
                <Cards />
                <Providers />
            <main>{children}</main>
            </div>
        </div>
    )
}

export default MainLayout
