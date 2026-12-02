import { useEffect, type JSX } from "react";

interface LightProps {
  isActive: boolean;
  setLightIndex: (index: number) => void;
  color: 'red' | 'yellow' | 'green';
  time: number;
  nextIndex: number;
}
export function Light({ isActive, setLightIndex, color, time, nextIndex }: LightProps): JSX.Element {
  const NEXT_LIGHT = nextIndex

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => {
        setLightIndex(NEXT_LIGHT)
      }, time)
      return () => clearTimeout(timer)
    }
  }, [isActive])
  return <div style={{ opacity: isActive ? 1 : 0.25 }} className={`inline-flex size-16 rounded-full bg-${color}-600 text-white font-semibold mx-4`}></div>
}