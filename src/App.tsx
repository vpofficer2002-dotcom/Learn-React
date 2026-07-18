import { createContext } from "react";
import User from "./components/User";

// -------- Context ----------
export const Data = createContext<string>("");
export const Data2 = createContext<number>(0);

const App = () => {
  // -------- variables ----------
  const name = "John";
  const age = 22;


  return (
    <div>
      <div>
        <Data.Provider value={name}>
          <Data2.Provider value={age}>
            <User />
          </Data2.Provider>
        </Data.Provider>
      </div>
    </div>
  )
}

export default App