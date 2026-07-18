import { useEffect, useState } from "react"

type Photos = {
  id: number;
  title: string;
  url: string;
}
const App = () => {
  const [data, setData] = useState<Photos[]>([]);

  useEffect(() => {
    async function getData() {
      const response = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=20");
      const data = await response.json();
      console.log(data);

      if (data && data.length) setData(data)
    }
    getData();
  }, [])
  return (
    <div>
      <div>
        <ul>{data.map((item) => (
          <li key={item.id}>
            <p> {item.id}</p>
            <p> {item.title}</p>
            <img src={item.url} />
            {/* <p> {item.title}</p> */}

          </li>
        ))}</ul>
      </div>
    </div>
  )
}

export default App