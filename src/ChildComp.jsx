import React from 'react';
export default class ChildComp extends React.Component {
    constructor(props) {
        super(props);
    }

    componentWillUnmount() {
        alert("Unmounted");
    }

    render() {
        return <>
            <h1>Test Component</h1>
        </>
    }
}