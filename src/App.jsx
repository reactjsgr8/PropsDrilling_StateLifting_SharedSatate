import { useState } from 'react'
import PropsDrilling from './PropsDrilling'
import StateLifting from './StateLifting'
import Sharedstate from './Sharedstate'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <PropsDrilling /> */}
      {/* <StateLifting /> */}
      <Sharedstate />
    </>
  )
}

export default App
