import { useEffect, useState, type JSX } from "react"
import { Light, type LightProps } from "./Light"
import { StopLightController, type State } from "./StopLightController"


export function StopLight({ lightProps, sequence }: { lightProps: LightProps[]; sequence: State[] }): JSX.Element {
  const [lightIndexes, setLightIndexes] = useState(sequence[0].activeIndexes)
  const [stopLightController] = useState(new StopLightController(sequence))
  const [activeTimeout, setActiveTimeout] = useState(0)
	const [currentStateIndex, setCurrentStateIndex] = useState(0)

useEffect(() => {
  if (activeTimeout > 0) {
      const timer = setTimeout(() => {
        stopLightController.changeState()
				setLightIndexes(stopLightController.currentState.activeIndexes)
				setActiveTimeout(stopLightController.currentState.time)
				setCurrentStateIndex(stopLightController.currentStateIndex)
      }, activeTimeout)
      return () => clearTimeout(timer)
  }
}, [activeTimeout, currentStateIndex])

useEffect(() => {
	setLightIndexes(stopLightController.currentState.activeIndexes)
	setActiveTimeout(stopLightController.currentState.time)
}, [])

  return (
    <>
    <div className="bg-black-600 flex w-fit flex-col gap-2 outline-2 self-center">
      <div className="mt-2"></div>
      {lightProps.map((lightProp: LightProps, index: number) => {
        return (
          <Light
            key={index}
            isActive={lightIndexes.includes(index)}
            color={lightProp.color}
          />
        )
      })}
      <div className="mb-2"></div>
    </div>
    </>)
}