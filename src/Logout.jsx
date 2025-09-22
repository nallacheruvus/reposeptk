import React from "react";
import authContext from "./AuthContext";

class Logout extends React.Component {
    static contextType = authContext;
    render() {
        return <>
            <p>Welcome to our portal once your job is done plz logout</p>
            <button onClick={this.context.logout}>Logout</button>
        </>

    }
}

export default Logout;