import { useState } from 'react'
import './App.css'
import { Green } from './Green'
import { Red } from './Red'
import { Yellow } from './Yellow'
import { Light } from './Light'

function App() {
  const [activeLight, setActiveLight] = useState<'red' | 'yellow' | 'green'>('green')
  console.log('activeLight', activeLight)
  // const [lightIndex, setLightIndex] = useState(2)
  // const lights: { color: 'red' | 'yellow' | 'green'; time: number; nextIndex: number }[] = [
  //   { color: 'red', time: 2000, nextIndex: 2 },
  //   { color: 'yellow', time: 1000, nextIndex: 0 },
  //   { color: 'green', time: 5000, nextIndex: 1 }
  // ]
  return (
    <>
    <h1 className="text-3xl font-bold underline">
      Silkine Interview
    </h1>
    <div className="bg-black-600 flex w-fit flex-col gap-2 outline-2 self-center">
      <div className="mt-2"></div>
      <Red isActive={activeLight === 'red'} setActiveLight={setActiveLight}/>
      <Yellow isActive={activeLight === 'yellow'} setActiveLight={setActiveLight}/>
      <Green isActive={activeLight === 'green'} setActiveLight={setActiveLight} />
      {/* {lights.map((light, index) => {
        return (
          <Light
            key={index}
            isActive={lightIndex === index}
            setLightIndex={setLightIndex}
            color={light.color}
            time={light.time}
            nextIndex={light.nextIndex}
          />
        )
      })} */}
      <div className="mb-2"></div>
    </div>
    </>
  )
}

export default App
