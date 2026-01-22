import navBar from './component/navbar';
import './App.css';
import NavBar from './component/navbar';
import Counters from './component/counters';
function App() {
  return (
    <div>
    <NavBar/>
    <main className="container">
      <Counters/>
    </main>
    </div>
  );
}

export default App;
