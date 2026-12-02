import type { JSX } from "react/jsx-runtime";

export interface LightProps {
  isActive: boolean;
  color: 'red' | 'yellow' | 'green' ;
}
export function Light({ isActive, color }: LightProps): JSX.Element {
  return <>
  <div style={{ opacity: isActive ? 1 : 0.25 }} className={`inline-flex size-16 rounded-full bg-${color}-600 text-white font-semibold mx-4`}></div>
  </>
}