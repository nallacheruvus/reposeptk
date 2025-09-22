import axios from "axios";
import React from "react";

class Axapp extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            data: [],
             url: 'https://api.thecatapi.com/v1/images/search?limit=10'
            // url:"https://api.sapleapis.com/coffee/iced"
        }
    }
    
    componentDidMount() {
        axios.get(this.state.url).then(a => this.setState({ data: a.data }));
    }

    render() {
        return <>
            <ul style={{listStyleType:'none'}}>
            {
                    this.state.data.map(n => <li> <img src={n.url} width="20%" height="20%" /></li>
               )
        }</ul>
    </>
}

}

export default Axapp;