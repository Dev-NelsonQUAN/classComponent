function Child(props) {
    return <button onClick={() => props.sendData("Hello from Child!")}>Send Data</button>;
}

export default Child;