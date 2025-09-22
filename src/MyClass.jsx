import React from "react";
import ChildComp from "./ChildComp";

export default class MyClass extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            fav: 'red',
            show:true
        }
    }


    del = () => {
        this.setState({ show: false });
    }

    componentDidMount() {
        setTimeout(() => {
            this.setState({ fav: 'blue' });
        }, 3000);
    }

    getSnapshotBeforeUpdate(prevprops, prevstate) {
        console.log('Life cycle meth******' + prevstate.fav);
        return null;
    }

    componentDidUpdate() {
        console.log('life cyc meth: '+this.state.fav);
    }

    render() {
        let myHead;
        if (this.state.show) {
            myHead=<ChildComp />
        }
        return <>
            <h1 style={{ backgroundColor: this.state.fav }}>Hai I will be updated</h1>
            <br />
            {myHead}
            <button onClick={this.del}>Delete</button>
        </>
    }
}