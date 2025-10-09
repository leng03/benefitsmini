import {useState} from "react";
import {Button, Form, FormControl} from "react-bootstrap";

function Login({onLogin, onRegister}) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    function sendCredentials(e) {
        e.preventDefault();
        onLogin({username, password});
    }

    return <>
        <Form onSubmit={sendCredentials}>
            <FormControl type={"text"} placeholder={"Username"} onChange={(e) => setUsername(e.target.value)} required/>
            <FormControl type={"password"} placeholder={"Password"} onChange={(e) => setPassword(e.target.value)} required/>
            <Button type={"submit"}>Login</Button>
        </Form>
        <Button type="button" onClick={() => onRegister()}>Register</Button>
    </>
}

export default Login;