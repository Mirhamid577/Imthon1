import React from 'react'
import Logo from '../assets/Five star.png'
import Logo2 from '../assets/Cart1.png'

const ProductCard = ({ product, backgroundColor, aksiyaColor }) => {
  const { name, price, aksiya, img } = product;

  return (
    <div className='h-[420px] transition-transform duration-300 hover:scale-110  mt-[100px]'>

      <div className="w-[320px] h-[290px]  rounded-[15px] flex items-start flex-col"
        style={{ backgroundColor }}>

        {aksiya && (
          <div
            className="w-[55px] h-[30px] ml-[20px] mt-[10px] rounded-[5px] flex items-center justify-center text-white text-sm font-bold"
            style={{ backgroundColor: aksiyaColor || '#DB4444' }}  // если цвета нет, будет красный
          >
            <h2>{aksiya}</h2>
          </div>
        )}

        <img src={img} alt={name} className="w-full h-[250px] object-contain" />
        <button className='bg-[#000000] h-[50px] w-full text-[#FFFFFF] flex items-center justify-center gap-[10px]'>
          <img src={Logo2} alt="" />
          <span>Add To Cart</span>
        </button>
      </div>

      <div className='mt-[20px] flex flex-col gap-[8px]'>
        <h1 className='text-[#000000] text-[17px] font-bold'>{name}</h1>
        <div className='flex items-center gap-[12px]'>
          <p className='text-[#DB4444]'>${price}</p>
          <p className='text-gray-500 line-through'>$1160</p>
        </div>

        <div className='flex items-center gap-[10px]'>
          <img src={Logo} alt="" />
          <p className='text-gray-500'>(65)</p>
        </div>

      </div>
    </div>
  )
}

export default ProductCard
