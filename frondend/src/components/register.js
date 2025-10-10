import {Button, Form, FormControl, FormGroup, FormLabel, FormText} from "react-bootstrap";
import {useState} from "react";

function Register({handleRegister, back}) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    return (
        <div>
            <h2>Register</h2>
            <Form onSubmit={(e)=>{e.preventDefault(); handleRegister(username, password)}}>
                <FormGroup>
                    <FormLabel column={"lg"}>UsernameLabel</FormLabel>
                    <FormControl onChange={e => setUsername(e.target.value)} type="text" placeholder="Username" required/>
                    <FormText>No info sharing</FormText>
                </FormGroup>
                <FormGroup>
                    <FormLabel column={"lg"}>Password</FormLabel>
                    <FormControl onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" required/>
                    <FormText>No info sharing</FormText>
                </FormGroup>
                <Button type="submit">Register</Button>
            </Form>
            <Button variant="danger" type="submit" onClick={back}>Cancel</Button>
        </div>
    )
        ;
}

export default Register;