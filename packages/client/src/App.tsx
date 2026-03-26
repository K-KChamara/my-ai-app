import { useEffect, useState } from 'react';
import './App.css';

function App() {
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetch('/api/hello')
            .then((res) => res.json())
            .then((data) => setMessage(data.message));
    }, []);

    return <h1 className="text-3xl font-bold text-center p-4">{message!}
    
    



    
    </h1>;
}

export default App;
