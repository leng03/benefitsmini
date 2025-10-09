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

    function handleLogin(credentials) {
        if (credentials.username === username && credentials.password === password) {
            setLoggedIn(true)
        }
    }
    function handleRegister(u,p) {
        setRegister(false)
        setUsername(u)
        setPassword(p)
    }

    if (loggedIn) {
        return <>
            <Dashboard back={() => setLoggedIn(false)} />
        </>
    } else if (register) {
        return <Register handleRegister={handleRegister}/>
    } else
        return <Login onLogin={handleLogin} onRegister={() => setRegister(true)} />
}

export default App;
