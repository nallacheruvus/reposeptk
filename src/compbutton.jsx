import { useContext } from "react";
import themeContext from "./mycontext";

function Compbutton(props) {
    const theme = useContext(themeContext);
    return <>
        {/* <button style={{backgroundColor:theme.background,color:theme.foreground}}>Styled Button</button> */}

        {
            theme.arr.map(n => <button style={{backgroundColor:theme.background,color:theme.foreground}}>{ n}</button>)
}
    </>
}

export default Compbutton;