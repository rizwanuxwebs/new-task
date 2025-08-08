import React,{useState, useRef, useEffect} from 'react';
import Search from '../../../assets/search-logo.svg';
import Filter from '../../../assets/sort.svg'
import RightArrow from '../../../assets/arrow-r-w.svg'

const Providers:React.FC = () => {


    const [showPopup, setShowPopup] = useState(false);
    const popupRef = useRef<HTMLDivElement | null>(null);

    // Close popup if clicked outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
        if (
            popupRef.current &&
            !popupRef.current.contains(event.target as Node)
        ) {
            setShowPopup(false);
        }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const [isOpen, setIsOpen] = useState(false);
        const [selected, setSelected] = useState('');

        const options = [
            '5 Star Rating',
            '4 Star Rating',
            '3 Star Rating',
            '2 Star Rating',
            '1 Star Rating',
        ];

        const toggleDropdown = () => setIsOpen(!isOpen);

        const handleSelect = (option: string) => {
            setSelected(option);
            setIsOpen(false);
        };

        return (
            <div className="flex justify-between items-center bg-white rounded-t-[10px] mt-[13px] p-5">
                <div>
                    <h5 className="text-[20px] font-bold leading-8">Care Providers</h5>
                </div>
                <div className='flex gap-4 items-center'>

                {/* Search Bar */}

                    <form action="#">
                    <div className="relative">
                        <img
                        src={Search}
                        alt="Search"
                        className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-4 h-4"
                        />
                        <input
                        type="text"
                        placeholder="Search with Provider name, zip code"
                        className="border-[1px] p-2.5 pl-9 w-[338px] rounded-[10px] text-sm"
                        onClick={() => setShowPopup(true)}
                        />
                        {showPopup && (
                            <div className="absolute left-0 top-12 bg-white shadow-md border rounded-md p-4 w-full z-20">
                                <p className="text-sm text-gray-600">🔍 You can search by:</p>
                                <ul className="list-disc list-inside text-sm mt-2 text-gray-700">
                                <li>Provider’s full or partial name</li>
                                <li>ZIP code</li>
                                <li>Specialization</li>
                                </ul>
                            </div>
                            )}
                    </div>
                    </form>

                {/* Filter button */}

                    <div className="relative inline-block text-left">
                <div
                    className="cursor-pointer flex gap-4 items-center text-sm font-medium"
                    onClick={toggleDropdown}
                >
                    <p>Filter By</p>
                        <div className='flex border rounded-[10px] p-2.5 gap-1.5'>
                            <p>{selected || 'Rating'}</p>
                            <img src={Filter} alt="" />
                        </div>
                </div>

                {isOpen && (
                    <div className="absolute z-1 mt-2 p-1.5 w-40 right-2.5 bg-white shadow-lg text-sm rounded-[10px]">
                    {options.map((option, i) => (
                    <div
                        key={`${option}-${i}`}
                        onClick={() => handleSelect(option)}
                        className="px-4 py-2 hover:bg-[#E7F2F9] rounded-[5px] cursor-pointer"
                    >
                        {option}
                    </div>
                    ))}
                    </div>
                )}
                    </div>   
                           
                    <button className='bg-black rounded-[10px] text-white p-2.5 flex gap-1.5 items-center cursor-pointer'>
                            <span>View All Listing</span>
                            <img src={RightArrow} alt="arrow" />
                    </button>
                </div>
            </div>
  );
};

export default Providers;
