import React from 'react';
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext.jsx';
import { Link } from 'react-router-dom';


const ProductItems = ({id,image,name,price}) => {
    const {currency} = useContext(ShopContext);
  return (
    <Link to={`/product/${id}`} className='text-gray-700 cursor-pointer'>
      <div className='overflow-hidden'>
        <img className='hover:scale-110 transition ease-in-out w-[300px] h-[400px] object-cover' src={image[0]} alt="" />
      </div>
      <p className='pt-3 pb-1 text-sm break-words w-full'>{name}</p>
      <p className='text-sm font-medium w-full'>{currency}{price}</p>
    </Link>
  )
}

export default ProductItems;


