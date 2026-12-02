import { useEffect, type JSX } from "react";

export function Yellow({ isActive, setActiveLight }: { isActive: boolean; setActiveLight: (light: 'red' | 'yellow' | 'green') => void }): JSX.Element {
  const NEXT_LIGHT = 'red'

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => {
        setActiveLight(NEXT_LIGHT)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [isActive])
  return <div style={{ opacity: isActive ? 1 : 0.25 }} className="inline-flex size-16 rounded-full bg-yellow-600 text-white font-semibold mx-4"></div>
}