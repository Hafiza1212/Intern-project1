import React from 'react'
import Green from '../assets/logo.png'
import Heart from '../assets/heart.png'
import Heead from '../assets/heead.png'
import Curt from '../assets/curt.png'


const Head = () => {
  return (
    <>
    <div className='h-[55px] w-[1920px] items-center text-white flex gap-200 justify-center bg-green-800'>
<h5>254 Lillian, Holbrook
        info@santizex-site.com</h5>
      <h5>facebook - behance - interest</h5>
      </div>
      <div className='bg-[#FFFFFF] h-[104px] w-[1920px] gap-[100px] justify-center items-center flex'>
        <img className='h-[36px] w-[165px]'src={Green} />
        <ul className='flex gap-[50px] font-bold'>
          <li className='text-green-600 '>Home</li>
          <li>About</li>
          <li>Shop</li>
          <li>Pages</li>
          <li>Blog</li> 
          <li>Content</li>

        </ul>
        <div className='flex gap-3'>
        <img className='h-[35px] w-[35px]' src={Heart} />
        <img className='h-[52px] w-[52px]' src={Heead} />
          <img className='h-[35px] w-[35px]'src={Curt} />
          </div>
        <button className='h-[52px] w-[154px] bg-green-600'>GET A QUATE</button>

      </div>
   </>
  )
}

export default Head