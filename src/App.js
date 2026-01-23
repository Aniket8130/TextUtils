import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
// import TextForm from './components/TextForm';

function App() {
  return (
   <>
  <Navbar title= "textUtils2" aboutText="About us"/>
 
  <div className="container my-3">
  {/* <TextForm heading = "enter your text to analyse it"/> */}
  <About />
  </div>
   </>
  );
}

export default App;
