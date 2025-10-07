import './App.css';
import Login from "./components/Login";
import {useState} from "react";

function App() {
    const [loggedIn, setLoggedIn] = useState(false)

    function handleLogin(credentials) {
        if (credentials.username === 'leng' && credentials.password ==='xiong') {
            setLoggedIn(true)
        }
    }

    if (loggedIn) {
        return <>
            <h1>
                Main app
            </h1>
        </>
    } else
        return <Login onLogin={handleLogin} />
}

export default App;
