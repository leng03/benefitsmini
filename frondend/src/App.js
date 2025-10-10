import './App.css';
import Login from "./components/Login";
import {useState} from "react";
import Dashboard from "./components/dashboard";
import Register from "./components/register";


function App() {
    const [loggedIn, setLoggedIn] = useState(false)
    const [register, setRegister] = useState(false)
    const [username, setUsername] = useState("leng");
    const [password, setPassword] = useState("xiong");

    async function handleLogin(credentials) {
        const user = await fetch(`http://localhost:8081/login?username=${credentials.username}&password=${credentials.password}`)
        if (user.ok) {
            const data = await user.json();
            setLoggedIn(data)
            console.log("login ok", data)
        }
        console.log("login",user)
        // if (credentials.username === username && credentials.password === password) {
        //     setLoggedIn(true)
        // }
    }
    async function handleRegister(u,p) {
        const data = await fetch(`http://localhost:8081/register?username=${u}&password=${p}`)
        if (data.ok) {
            setRegister(false);
        }
        console.log("register", data);
        // setRegister(false)
        // setUsername(u)
        // setPassword(p)
    }

    if (loggedIn) {
        return <>
            <Dashboard back={() => setLoggedIn(false)} />
        </>
    } else if (register) {
        return <Register handleRegister={handleRegister} back={() => setRegister(false)}/>
    } else
        return <Login onLogin={handleLogin} onRegister={() => setRegister(true)} />
}

export default App;
