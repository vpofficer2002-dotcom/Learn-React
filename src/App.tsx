import type { UserType } from './types/User';

const App = () => {
  const nameValue = 'Fatima Salih Abuzid';
  const ageValue = 24;
  const majorValue = 'Software Development';
  const isGraduatdValue = false;
  const imageValue = 'https://tse4.mm.bing.net/th/id/OIP.ayACpdslq2Oq9hSUQnfMWQHaF1?r=0&rs=1&pid=ImgDetMain&o=7&rm=3';
  const hobbiesListValue = [
    { id: 1, label: "drawing" },
    { id: 2, label: "swimming" },
    { id: 3, label: "listen to song" },
    { id: 4, label: "reading books" },
  ]

  return (
    <>
      <User name={nameValue}
        age={ageValue}
        major={majorValue}
        isGraduated={isGraduatdValue}
        image={imageValue}
        hobbyies={hobbiesListValue}
      />
    </>
  );
}


export default App;

export const User = ({ name, age, major, isGraduated, image, hobbyies }: UserType) => {
  return <section>
    <div>

      <h1>{name}</h1>
      <h1>{age}</h1>
      <h1>{major}</h1>
      <h1>{isGraduated.toString()}</h1>
      <h1><img src={image} /></h1>
      <ul>

        {hobbyies.map((habbit) => (

          <h1 key={habbit.id}>
            {habbit.label}
          </h1>
        ))}


      </ul>

    </div>
  </section>
}