import { useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import theme from "./mytheme";
import themeContext from "./mycontext";

const NComp = () => {
    const counter = useSelector(state => state);
    const dispatch = useDispatch();
    const theme = useContext(themeContext);
    return <>
        {/* <button onClick={() => dispatch({ type: "Car",pl:'Octavio Skoda' })}>Cars</button>
        <button onClick={() => dispatch({ type: "Bike",pl:'Bennelli Mortino' })}>Bikes</button> */}
        {
            ["Octavio Skoda Motors", "Punto Fiat Motors", "E Class Mercedes Benz", "Thar Jeep", "Lincoln Continental Motors"].map(n => <button style={{backgroundColor:theme.background,color:theme.foreground}} onClick={()=>dispatch({type:"Car",pl:{n}})}>{ n}</button>)
        }
        <br />
        <h1>The value in the store is :{ JSON.stringify(counter)}</h1><br/>
    </>
}

export default NComp;