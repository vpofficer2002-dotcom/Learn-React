import { useEffect, useState } from "react"


type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string,
    suite: string,
    city: string,
    zipcode: string
  };
  phone: string;
  website: string;
  company: {
    name: string,
    catchPhrase: string,
    bs: string;
  }

}
const App = () => {
  const [data, setData] = useState<User[]>([]);

  useEffect(() => {
    async function getData() {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await response.json();
      if (data && data.length) setData(data);
    }
    getData();
  })
  return (
    <div style={{ background: "white" }}>
      <ul>
        {data.map((item) => (
          <li key={item.id} style={{ borderRadius: "10px", border: "2px solid white", background: "#c1eaf4", color: "black" }}>
            <p>{item.id}</p>
            <p>{item.name}</p>
            <p>{item.username}</p>
            <p>{item.email}</p>
            <p>{item.address.street}</p>
            <p>{item.address.suite}</p>
            <p>{item.address.city}</p>
            <p>{item.address.zipcode}</p>
            <p>{item.phone}</p>
            <p>{item.website}</p>
            <p>{item.company.name}</p>
            <p>{item.company.catchPhrase}</p>
            <p>{item.company.bs}</p>








          </li>
        ))}
      </ul>
    </div>
  )
}

export default App