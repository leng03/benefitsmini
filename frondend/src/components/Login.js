import {useState} from "react";

function Login(props) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    function sendCredentials(){
        props.onLogin({username, password});
    }
    return <>
        <input type={"text"} placeholder={"Email"} onChange={(e) => setUsername(e.target.value)} />
        <input type={"password"} placeholder={"Password"} onChange={(e) => setPassword(e.target.value)} />
        <button onClick={sendCredentials}>Login</button>
    </>
}

export default Login;