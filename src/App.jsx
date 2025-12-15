// src/App.jsx
import './App.css'
// 1. අපි හදපු Header එක මෙතනට ගෙන්වා ගන්නවා (Import)
import Header from './components/Header';

function App() {
  return (
    <div>
      {/* 2. මෙතනදී අපි ඒක පාවිච්චි කරනවා */}
      <Header /> 
      
      <h1>My Super React App</h1>
      <p>මේ මම මුල සිට සාදන React ඇප් එකයි.</p>
    </div>
  )
}

export default App