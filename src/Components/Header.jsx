import React from 'react'
import Logo from '../assets/Wishlist.png'
import Logo2 from '../assets/Cart1 with buy.png'
import Logo3 from '../assets/user.png'
import Logo4 from '../assets/Component 2.png'

const Header = ({ searchQuery = '', setSearchQuery = () => {} }) => {
  return (
    <header className='p-5 border-b border-b-[#00000080] w-full'>
      <nav className='flex items-center justify-between max-w-[1400px] mx-auto'>
        <div>
          <h1 className='text-[#000000] font-bold text-[25px]'>Exclusive</h1>
        </div>

        <div>
          <ul className='flex items-center gap-[48px]'>
            <li><a href="#">Home</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Sign Up</a></li>
          </ul>
        </div>

        <div className='flex items-center gap-[30px]'>
          <div className='w-[270px] h-[38px] bg-[#F5F5F5] flex items-center justify-between px-3 rounded'>
            <input
              type="search"
              placeholder='What are you looking for?'
              className='outline-none w-full h-full bg-transparent'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <img src={Logo4} alt="search" className="w-5 h-5" />
          </div>

          <div className='flex items-center gap-[16px]'>
            <img src={Logo} alt="wishlist" className="w-6 h-6" />
            <img src={Logo2} alt="cart" className="w-6 h-6" />
            <img src={Logo3} alt="user" className="w-6 h-6" />
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
