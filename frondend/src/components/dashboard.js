import {Button} from "react-bootstrap";

function Dashboard({back}) {

    return (
        <div>
            <Button onClick={back}>Back</Button>
            <h1>Nothing here yet just a blank dashboard</h1>
        </div>
    );
}

export default Dashboard;