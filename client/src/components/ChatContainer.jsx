import React, { useEffect, useRef } from 'react'
import assets, { messagesDummyData } from '../assets/assets'
import { formatMessageTime } from '../lib/utils';

const ChatContainer = ({selectedUser,setSelectedUser}) => {
const scrollEnd = useRef();
const prevUserId = useRef(null);

useEffect(() => {
  if (selectedUser && prevUserId.current !== selectedUser._id) {
    prevUserId.current = selectedUser._id;

    setTimeout(() => {
      if (scrollEnd.current) {
        scrollEnd.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  }
}, [selectedUser]);
 


  return  selectedUser ? (
    <div className='h-full overflow-scroll realtive backdrop-blur-lg scrollbar-hide'>
      {/* Header */}
      <div className='flex items-center gap-3 py-3 mx-4 border-b border-stone-500'>
        <img src={assets.profile_martin} alt="profile" className='w-8 rounded-full' />
        <p className='flex-1 text-lg text-white flex items-center gap-2'>
          Ronak Bagri 
          <span className='w-2 h-2 rounded-full bg-green-500'></span>
        </p>
        <img onClick={()=>setSelectedUser(null)} src={assets.arrow_icon} alt="" className='md:hidden max-w-7'/>
        <img src={assets.help_icon} alt="" className='max-md:hidden max-w-5 invert'/>
      </div>
      {/* Chat area */}
      <div className='flex flex-col h-[calc(100%-120px)] overflow-y-scroll p-3 pb-6 scrollbar-hide'>
        {messagesDummyData.map((msg,index)=>(
          <div key={index} className={`flex items-end gap-2 justify-end ${msg.senderId !=='680f50e4f10f3cd28382ecf9' && 'flex-row-reverse'}`}>
            {msg.image?(
              <img src={msg.image} alt='' className='max-w-[230px] border border-gray-700 rounded-lg overflow-hidden mb-8'/>
            ):(
              <p className={`p-2 max-w-[200px] md:text-sm font-light rounded-lg mb-8 break-all bg-blue-500/50 text-white ${msg.senderId === '680f50e4f10f3cd28382ecf9' ? 'rounded-br-none':'rounded-bl-none'}`}>{msg.text}</p>
            )}
            <div className='text-center text-xs'>
              <img src={msg.senderId==='680f50e4f10f3cd28382ecf9' ? assets.avatar_icon : assets.profile_martin} alt="" className='w-7 rounded-full'/>
              <p className='text-gray-500'>{formatMessageTime(msg.createdAt)}</p>
            </div>
          </div>
        ))}
        <div ref={scrollEnd}></div>
      </div>
      {/* bottom area */}
      <div className='absolute bottom-0 left-0 right-0 flex items-center gap-3 p-3'>
        <div className='flex-1 flex items-center bg-gray-100/12 px-3 rounded-full'>
          <input type="text" name="" id="" placeholder='Send a message' className='flex-1 text-sm p-3 border-none rounded-lg outline-none text-white placeholder-gray-200' />
          <input type="file" name="" id="image" accept="image/*,video/*,audio/*,application/pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden />
          <label htmlFor="image">
            <img src={assets.gallery_icon} alt=""  className='w-5 mr-2 cursor-pointer'/>
          </label>
          <img src={assets.send_button} alt="" className='w-7 cursor-pointer'/>
        </div>
      </div>
    </div>
  ) : (
    <div className='flex flex-col items-center justify-center gap-2 text-gray-500 bg-white/20 max-md:hidden'>
      <img src="/4.png" alt="" className='max-w-20' />
      <p className='text-lg font-medium text-black/60'>LinkUp and stay close !</p>
    </div>
  )
}

export default ChatContainer
