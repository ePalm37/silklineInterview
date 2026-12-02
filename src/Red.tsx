import { useEffect, type JSX } from "react";

export function Red({ isActive, setActiveLight }: { isActive: boolean; setActiveLight: (light: 'red' | 'yellow' | 'green') => void }): JSX.Element {
  const NEXT_LIGHT = 'green'

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => {
        setActiveLight(NEXT_LIGHT)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [isActive])
  return <div className={`inline-flex size-16 rounded-full bg-red-600 text-white font-semibold mx-4 opacity-${isActive ? '100' : '25'}`}></div>
}