import React, { useState } from 'react'
import TodoForm from './feature/TodoForm'
import { RxCross2 } from 'react-icons/rx'

function TodoList() {
  const [confirmButton, setConfirmButton] = useState(false);
  const [updateConfirmstate, setUpdateConfirmstate] = useState(false);

  
  const confirmState = ()=>{
    setConfirmButton(true)
    setUpdateConfirmstate(false)
    alert(confirmButton)
  }
  const cancelState = () =>{
    setConfirmButton(false)
    setUpdateConfirmstate(false)
    // alert(confirmButton)
  }

  return (
    <div className='w-full h-[100vh] bg-gray-300 flex justify-center items-center'>

      <TodoForm confirm={confirmButton} updateConfirm={setUpdateConfirmstate}/>   


      <div className={`absolute w-full bg-gray-100 bg-opacity-50 h-[100vh] py-[5%] justify-center items-center transition-colors duration-3000 ${updateConfirmstate?"flex":"hidden"}`}>
        <div className='w-[50%] bg-[#E94C3C] shadow-full p-[24px] rounded-[10px] relative'>
          <h1 className='text-[24px] text-white'>Please confirm you want to delete this item. </h1>
          <div className="gap-3 mt-[48px] flex justify-end items-center">
            <button className='text-[18px] text-white px-[14px] py-[8px] rounded-[6px] bg-[#222831]' onClick={confirmState}>Confirm</button>
            <button className='text-[18px] px-[14px] py-[8px] rounded-[6px] bg-white'  onClick={cancelState}>Cancel</button>
          </div>
          <div className="absolute top-3 right-3" onClick={cancelState}>
            <RxCross2 className='text-white text-[30px] hover:cursor-pointer' />
          </div>
        </div>
      </div>
    </div>
)
}
export default TodoList