import React from "react";
import authContext from "./AuthContext";

class Login extends React.Component{
    static contextType = authContext;
    render() {
        return <>
            <p>Please authorize to get into our portal</p>
            <button onClick={this.context.login}>Login</button>
        </>
    }
}

export default Login;