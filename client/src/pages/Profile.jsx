import React, { useState } from 'react'
import assets from '../assets/assets'
import { useNavigate } from 'react-router-dom';

function Profile() {
  const [selectedImg,setSelectedImg]=useState(null);
  const navigate = useNavigate()
  const [name,setName]=useState("Ronak Bagri")
  const [bio,setBio]=useState("By Linking using LinkUp i feel Up.")

  const handleSubmit=async(e)=>{
    e.preventDefault()
    navigate('/')
  }



  return (
    <div className='min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>
      <div className='w-5/6 max-w-2xl backdrop-blur-2xl text-black/70 border-2 border-gray-600 flex items-center justify-between
      max-sm:flex-col-reverse rounded-lg'>
        <form onSubmit={handleSubmit} className='flex flex-col gap-5 p-10 flex-1'>
          <h3 className='text-black/60 font-medium text-2xl'>Profile Details</h3>
          <label htmlFor="avatar" className='flex items-center gap-3 cursor-pointer'>
            <input onChange={(e)=>setSelectedImg(e.target.files[0])} type="file" name="" id="avatar" accept='.png, .jpg, .jpeg' hidden />
            <img src={selectedImg?URL.createObjectURL(selectedImg) : assets.avatar_icon} alt="" className={`w-12 h-12 ${selectedImg && 'rounded-full'}`}/>
            Upload Profile Image
          </label>
          <input onChange={(e)=>setName(e.target.value)} value={name} type="text" className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' placeholder='Your Name' required/>
          <textarea onChange={(e)=>setBio(e.target.value)} value={bio} rows={4} className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
            placeholder='Write Profile bio ....' required></textarea>
            <button className='py-3 bg-gradient-to-r from-indigo-400 to-blue-600 text-white rounded-full cursor-pointer' type='submit'>Save</button>
        </form>
        <img className='max-w-44 aspect-square  mx-10 max-sm:mt-10' src='/4.png' alt="logo" />
      </div>
    </div>
  )
}

export default Profile
