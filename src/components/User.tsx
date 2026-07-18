import { useContext } from "react"
import { Data, Data2 } from "../App"

const User = () => {

    const userName = useContext(Data);
    const userAge = useContext(Data2);
    return (
        <h1>My Name Is {userName} And I'm {userAge} Year</h1>
    );
}

export default User