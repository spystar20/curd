import React from 'react'

const UserForm = () => {
  return (
    <div className='w-full px-20 py-10 flex '>
      <div className='flex flex-col gap-5 w-full p-10'>
         <h2 className='text-3xl font-semibold capitalize text-black ' >Fill the form</h2> 
         <form action="get" className='flex flex-col w-full gap-5 p-10 justify-center items-center border rounded-xl '>
            <input className='w-full border outline-0 p-3 rounded-xl' type="text" name="name" id="name" placeholder='Enter your name'/>
            <input className='w-full border outline-0 p-3 rounded-xl' type="email" name="email" id="email" placeholder='Enter your email'/>
            <input className='w-full border outline-0 p-3 rounded-xl' type="text" name='age' id='age' placeholder='Enter Your Age'/>
            <input className='w-full text-white font-semibold cursor-pointer outline-0 p-3 bg-purple-300  rounded-xl hover:bg-gradient-to-r hover:scale-95 hover:from-purple-200 hover:via-purple-300 hover:to-purple-200 transition-all' type="button" value="Submit" />
        </form>
        </div>
        <div className='flex flex-col gap-5 w-full p-10 '>
         <h2 className='text-3xl font-semibold capitalize text-black ' >user list</h2> 
         <div className='shadow-lg w-full rounded-lg flex  gap-10 p-5 '>
<div className='flex flex-col gap-2 border-r pr-12 border-r-gray-300' >
  <h2 className='flex gap-20 text-lg font-semibold py-3 border-b border-b-purple-300'>Name</h2>
  <ul className='flex '>
    <li>Khushi</li>
  </ul>
</div>
<div className='flex flex-col gap-2 border-r pr-12 border-r-gray-300' >
  <h2 className='flex gap-20 text-lg font-semibold  py-3 border-b border-b-purple-300'>Email</h2>
  <ul className='flex '>
    <li>Khushi@24gmail.com</li>
  </ul>
</div>
<div className='flex flex-col gap-2' >
  <h2 className='flex gap-20 text-lg font-semibold  py-3 border-b border-b-purple-300'>Age</h2>
  <ul className='flex '>
    <li>21</li>
  </ul>
</div>
      </div>

        </div>
    </div>
  )
}

export default UserForm