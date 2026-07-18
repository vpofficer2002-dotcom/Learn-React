import { useEffect, useState } from "react"

const App = () => {
  const [count, setCount] = useState<number>(0);

  const handleCount = () => setCount(count + 1);

  useEffect(() => {
    console.log("Components created");
  }, [count]);
  return (
    <div>
      <div>
        <button onClick={handleCount}>{count}</button>
      </div>
    </div>
  )
}

export default App