import React from 'react';
import Greetings from './components/Greetings';
import Welcom from './components/Welcom';
import UserProfile from './components/UserProfile';
import Parents from './components/Parents';
import Timer from './components/Timer';

function App() {
    return (
        <div>
            <Welcom />
            <Greetings name="Alice" />
            <UserProfile name="Bob" age={30} />
            <Parents />
            <Timer />
        </div>
    );
}

export default App;