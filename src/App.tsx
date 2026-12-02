import './App.css'
import { StopLight } from './Stoplight'

function App() {
  /**
   * 
   */
  return (
    <>
    <h1 className="text-3xl font-bold underline">
      Silkine Interview
    </h1>
    <div className="bg-black-600 flex w-fit flex-row gap-2 outline-2 self-center">
    <StopLight lightProps={[
      { isActive: false,  color: 'red', },
      { isActive: false,  color: 'yellow', },
      { isActive: false,  color: 'green',  }
    ]}
    sequence={[
      { time: 5000, activeIndexes: [2] },
      { time: 1000, activeIndexes: [1] },
      { time: 2000, activeIndexes: [0] }
    ]}
    />
    <div className="mt-2"></div>
    <StopLight lightProps={[
      { isActive: false,color: 'red' },
      { isActive: false, color: 'yellow' },
      { isActive: false,color: 'green'}
    ]}
    sequence={[
      { time: 1000, activeIndexes: [2] },
      { time: 1000, activeIndexes: [1] },
      { time: 2000, activeIndexes: [] }
    ]}
    />
      <StopLight lightProps={[
      { isActive: false, color: 'red',  },
      { isActive: false, color: 'yellow' },
      { isActive: false, color: 'green'}
    ]}
    sequence={[
      { time: 1000, activeIndexes: [0, 1] },
      { time: 2000, activeIndexes: [2] },
      { time: 1000, activeIndexes: [0, 1] }
    ]}
    />
    </div>
    </>
  )
}

export default App
