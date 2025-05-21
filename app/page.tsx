//
'use client'
// This is a client component
import React from 'react'

const page = () => {
  const[state, setState] = React.useState('')
  const[name, setName] = React.useState<string[]>([])

  const handleSubmit =() => {
    setName([...name, state]);
  }

  
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
      <input value={state} onChange={(e) => setState(e.target.value)} className='border-2 border-gray-300 rounded-md p-2'
      placeholder='Enter Your Name'></input>
      <button onClick={() => setState('')} className='bg-blue-500 text-white rounded-md p-2 mt-2'>Clear</button>
      <button onClick={handleSubmit} className='bg-blue-500 text-white rounded-md p-2 mt-2'>Submit</button>
      <h1 className='text-3xl font-bold text-center'>Hello (state)</h1>
      <div className='flex flex-col items-center justify-center'>
        {name.map((name,index) => (
        <p key={index}>{name}</p>
        ))}
    </div>
    </div>
    
  )
}

export default page
