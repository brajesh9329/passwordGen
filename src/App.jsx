
import React, { useState ,useCallback, useEffect ,useRef } from 'react'

const App = () => {

  const [length, setLength] = useState(8)
  const [NumberAllowed, setNumberAllowed] = useState(false);
  const [CharAllowed, setCharAllowed] = useState(false);

  const [Password, setPassword] = useState("")

  const passwordRef =useRef(null)


  const PassGenerator = useCallback(()=>{
    let pass =""
    let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(NumberAllowed) str+="0123456789"

    if(CharAllowed) str+="!@#$%^&*_-+=~'"

    for (let i = 1; i <=length; i++){
      
      let char =Math.floor(Math.random()*str.length +1)
     
      pass+=str.charAt(char)

    }

    setPassword(pass)

  },[length ,NumberAllowed ,CharAllowed ,setPassword])

  const copyPasswordToclipboard =useCallback(()=>{
    passwordRef.current?.select()
  window.navigator.clipboard.writeText(Password)
  },[Password])


  useEffect(()=>{PassGenerator()},[length,NumberAllowed,CharAllowed,PassGenerator])
 
  return (
    <div className='bg-black w-full h-full'>
    <div className=' text-center bg-gray-500 w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 '>
Password Generator
<div className='flex shadow rounded-lg overflow-hidden mb-4'>
<input 
type="text" 
value={Password}
className='outline-none w-full py-1 px-3 text-black border-2'
placeholder='password'
readOnly
 
ref={passwordRef}
// git remote add origin git@github.com:brajesh9329/PassworGenerator.git


/>

<button
onClick={copyPasswordToclipboard}
 className='outline-none bg-blue-500 text-white px-3 py-0.5 shrink-0'>copy</button>
</div>

<div className='flex text-sm gap-x-2'>
  <div className='flex items-center gap-x-1'>
    <input type="range" min={8}
    max={100}
    value={length}
    className='cursor-pointer'
    onChange={(e)=>{setLength(e.target.value)}} />

    <label>length:{length}</label>
  </div>

  <div className='flex items-center gap-x-1'>
    <input type="checkbox" 
    defaultChecked={NumberAllowed}
    id='numberInput'
    onChange={()=>{
      setNumberAllowed((prev)=>!prev);
    }} />

    <label htmlFor="numberInput">Numbers</label>

    <input type="checkbox" 
    defaultChecked={CharAllowed}
    id='charInput'
    onChange={()=>{
      setCharAllowed((prev)=>!prev);
    }} />

    <label htmlFor="charInput">character</label>
  </div>
</div>

    </div>
    </div>
  )
}

export default App