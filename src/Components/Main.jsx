import React from 'react'
import ProductCard from './ProductCard'

const Main = ({ products = [], searchQuery = '' }) => {
  const q = (searchQuery || '').toString().trim().toLowerCase()

  const filteredProducts = q
    ? products.filter(p => (p.name || '').toString().toLowerCase().includes(q))
    : products

  return (
    <main className="max-w-[1400px] mx-auto px-4">
      <div className='flex items-center justify-between mt-[50px]'>
        <h1 className='text-[#000000] text-[40px]'>Products</h1>
        <button className='w-[220px] h-[53px] border border-solid border-[#00000080]'>
          Move All To Bag
        </button>
      </div>

      <div className='mt-10'>
        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500 py-20">No products found</p>
        ) : (
          <div className='grid grid-cols-4 gap-6'>
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                backgroundColor="#F5F5F5"
              />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default Main
