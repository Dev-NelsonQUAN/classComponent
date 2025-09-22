import React from 'react';
import Child from './Child';

class Parents extends React.Component {
    handleChildData = (data) => {
        console.log("Data from child:", data);
    };

    render() {
        return <Child sendData={this.handleChildData} />;
    }
}

export default Parents;