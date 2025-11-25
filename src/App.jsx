import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
const App = () => {

  const boxref = useRef()

const {contextSafe}  = useGSAP()
  const rotateBox = contextSafe(() => {
   gsap.to(boxref.current,{
    rotate:360,
    duration:1,

   })
  })
  return (
    <main>
      <button onClick={rotateBox}>Animate</button>
      <div ref={boxref} className="box">Box</div>
    </main>
  )
}

export default App
