import axios from "axios";
import { useEffect, useState } from "react"

function AxAppaa(props) {
    const [d, SetD] = useState([]);
    useEffect(() => {
        axios.get("https://api.sampleapis.com/coffee/iced")
            .then(a => SetD(a.data));
    },[])
    return <>
        <ul>
            {
                d.map(n => <ul>
                    <li><label style={{backgroundColor:'silver'}}>{n.title}</label></li>
                    <li><img src={n.image} width="5%" heigth="5%" /></li>
                    <li><small>{n.description}</small></li>
                    <li>{ "*".repeat(150)}</li>
                </ul>)
            }
        </ul>
    </>
}
export default AxAppaa;