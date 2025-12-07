
import hngDivArrow from '../assets/img/hngDivArrow.svg';
import { Link } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import logo from '../assets/img/logo.svg';
import adlWhite from '../assets/img/adlWhite.svg';
import networkWhite from '../assets/img/networkWhite.svg';
import internWhite from '../assets/img/internWhite.svg';
import hireWhite from '../assets/img/hireWhite.svg';
import menuIcon from '../assets/img/menuIcon.svg';
import closeIcon from '../assets/img/x.svg';
import { useState } from 'react';


const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className='w-full bg-[#02afff] p-4 shadow sticky top-0 z-50'>
            <div className='max-w-8xl mx-auto px-4 sm:px-4 lg:px-26'>
                <div className='flex items-center justify-between h-16'>
                    {/* Logo Section */}
                    <div className='flex-shrink-0 cursor-pointer'>
                        <Link to='/'><img src={logo} alt="Logo" className='h-7 w-auto' /></Link>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className='hidden md:flex space-x-8 text-white font-light font-sans'>
                        <NavLink to='/hiretalent' className={({isActive}) => `flex items-center space-x-2 pb-1 ${isActive ? 'border-b-2 border-white' : ''}`}>
                            <img src={hireWhite} alt="Hire Talents" className='h-5 w-5' />
                            <span className='text-white'>Hire Talents</span>
                        </NavLink>
                        <NavLink to='/internship' className={({isActive}) => `flex items-center space-x-2 pb-1 ${isActive ? 'border-b-2 border-white' : ''}`}>
                            <img src={internWhite} alt="HNG Internship" className='h-5 w-5' />
                            <span className='text-white'>HNG Internship</span>
                        </NavLink>
                        <NavLink to='/learn' className={({isActive}) => `flex items-center space-x-2 pb-1 ${isActive ? 'border-b-2 border-white' : ''}`}>
                            <img src={adlWhite} alt="Learn" className='h-5 w-5' />
                            <span className='text-white'>Learn</span>
                        </NavLink>
                        <NavLink to='/premium' className={({isActive}) => `flex items-center space-x-2 pb-1 ${isActive ? 'border-b-2 border-white' : ''}`}>
                            <img src={networkWhite} alt="Premium" className='h-5 w-5' />
                            <span className='text-white'>Premium</span>
                        </NavLink>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className='md:hidden flex items-center'>
                        <button
                            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                            onClick={() => setMenuOpen(!menuOpen)}
                            className='focus:outline-none'
                        >
                            <img src={menuOpen ? closeIcon : menuIcon} alt={menuOpen ? 'Close' : 'Menu'} className='h-7 w-7' />
                        </button>
                    </div>

                    {/* Right Action Buttons (Desktop) */}
                    <div className='hidden md:flex bg-[#54BFFF] rounded-full items-center border-2 border-[#AEDFFF]'>
                        <a
                            href='https://wa.me/2349028495703?text=Hi%20HNG'
                            target='_blank'
                            rel='noopener noreferrer'
                            className='px-6 py-3 text-white font-light flex items-center space-x-2'
                        >
                            <span>Contact Us</span>
                            <img src={hngDivArrow} alt="Contact Arrow" className='h-4 w-3 text-white' />
                        </a>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Drawer */}
                    {menuOpen && (
                        <div className='fixedfir inset-0 z-40 bg-black bg-opacity-40 md:hidden' onClick={() => setMenuOpen(false)}>
                            <div
                                className='absolute top-0 left-0 w-full h-full bg-[#02afff] shadow-lg flex flex-col p-6'
                                onClick={e => e.stopPropagation()}
                            >
                        <button
                            aria-label='Close menu'
                            onClick={() => setMenuOpen(false)}
                            className='self-end mb-4 focus:outline-none'
                        >
                            <img src={closeIcon} alt='Close' className='h-7 w-7' />
                        </button>
                        <div className='flex flex-col space-y-6 flex-1'>
                            <NavLink to='/hiretalent' className={({isActive}) => `flex items-center space-x-2 text-white
                             font-light pb-1 ${isActive ? 'border-b-2 border-white' : ''}`} onClick={() => setMenuOpen(false)}>
                                <img src={hireWhite} alt="Hire Talents" className='h-5 w-5' />
                                <span>Hire Talents</span>
                            </NavLink>
                            <NavLink to='/internship' className={({isActive}) => `flex items-center space-x-2 text-white font-light pb-1 ${isActive ? 'border-b-2 border-white' : ''}`} onClick={() => setMenuOpen(false)}>
                                <img src={internWhite} alt="HNG Internship" className='h-5 w-5' />
                                <span>HNG Internship</span>
                            </NavLink>
                            <NavLink to='/learn' className={({isActive}) => `flex items-center space-x-2 text-white font-light pb-1 ${isActive ? 'border-b-2 border-white' : ''}`} onClick={() => setMenuOpen(false)}>
                                <img src={adlWhite} alt="Learn" className='h-5 w-5' />
                                <span>Learn</span>
                            </NavLink>
                            <NavLink to='/premium' className={({isActive}) => `flex items-center space-x-2 text-white font-light pb-1 ${isActive ? 'border-b-2 border-white' : ''}`} onClick={() => setMenuOpen(false)}>
                                <img src={networkWhite} alt="Premium" className='h-5 w-5' />
                                <span>Premium</span>
                            </NavLink>
                        </div>
                        <a
                            href='https://wa.me/2349028495703?text=Hi%20HNG'
                            target='_blank'
                            rel='noopener noreferrer'
                            className='flex items-center space-x-2 text-white font-light bg-[#54BFFF] rounded-full border-2 border-[#AEDFFF] px-6 py-3 mt-auto justify-center'
                            onClick={() => setMenuOpen(false)}
                        >
                            <span>Contact Us</span>
                            <img src={hngDivArrow} alt="Contact Arrow" className='h-4 w-3 text-white' />
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;