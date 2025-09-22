import React from "react";

var newData = {
    data: 'Data from HOC....',
    dataa:['Physics','Mathematics','Remote Sensing','Satellites','Radars']
}

var MyHoc = ComposedComponent => class extends React.Component{
    componentDidMount() {
        this.setState({data:newData.dataa})
    }
    render() {
        return <>
            <ComposedComponent {...this.props} {...this.state} />
        </>
    }
}


var MyHoca = ComposedComponent => class extends React.Component{
    componentDidMount() {
        this.setState({datab:newData.data})
    }
    render() {
        return <>
            <ComposedComponent {...this.props} {...this.state} />
        </>
    }
}



class MyComp extends React.Component{
    render() {
        return <>
            <h1>Child</h1>
            <h1>{this.props.data}</h1>
            <h1>{ this.props.datab}</h1>
          
        </>
    }
}
var AA = MyHoca(MyHoc(MyComp));
export default AA;