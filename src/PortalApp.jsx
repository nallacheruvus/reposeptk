import React from "react";
import Portal from "./Portal";

class PortalApp extends React.Component{
    state = {
        on:false
    }

    toggle = () => {
        this.setState({on:!this.state.on})
    }

    render() {
        return <>
            <header><h1>Welcome to react portal</h1></header>
            <>
                <button onClick={this.toggle}>Toggle Portal</button>
                <Portal>
                       { this.state.on?<h1>This is portal</h1>:null}
                </Portal>
            </>
        </>
    }
}

export default PortalApp;