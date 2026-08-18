// src/App.jsx
import LoginForm from './components/LoginForm';
import Message from './components/Message';

function App() {
  return (
    <div className="App">
      <div className="flex items-center justify-start">
        <Message/>
        <LoginForm />        
      </div>    
    </div>
  );
}

export default App;