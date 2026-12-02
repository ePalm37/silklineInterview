import { useEffect, type JSX } from "react";

export function Green({ isActive, setActiveLight }: { isActive: boolean; setActiveLight: (light: 'red' | 'yellow' | 'green') => void }): JSX.Element {
  const NEXT_LIGHT = 'yellow'

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => {
        setActiveLight(NEXT_LIGHT)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [isActive])

  return <div style={{ opacity: isActive ? 1 : 0.25 }} className="inline-flex size-16 rounded-full bg-green-600 text-white font-semibold mx-4"></div>
}