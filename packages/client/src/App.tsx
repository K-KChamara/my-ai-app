import { useEffect, useState } from 'react';
import './App.css';
import ChatBot from './components/ChatBot';

function App() {
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetch('/api/hello')
            .then((res) => res.json())
            .then((data) => setMessage(data.message));
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold text-center p-4">{message!}</h1>
            <ChatBot />
        </div>
    );
}

export default App;
