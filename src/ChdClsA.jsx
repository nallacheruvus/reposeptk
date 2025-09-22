import React from "react";
import themeContext from "./mycontext";

class ChdClsA extends React.Component{
    render() {
        return <>
            <themeContext.Consumer>
                {
                    v=><button style={{backgroundColor:v.background,color:v.foreground}}>My Button In Class</button>
                }
            </themeContext.Consumer>
        </>
    }
}

export default ChdClsA;