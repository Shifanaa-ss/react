import Counter from "./components/counter"
import Hobbies from "./components/hobbies"
// import About from "./components/about"
import Contact from "./components/contact"
import Home from "./components/home"
import Array from "./components/array"
import Voting from "./components/voting"
import { BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbar from "./components/navbar"
function App(){
  return(
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/counter" element={<Counter/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/array" element={<Array/>}/>
        <Route path="/hobbies" element={<Hobbies/>}/>
        <Route path="/voting" element={<Voting/>}/>

      </Routes>
      
      </BrowserRouter>
   
    </div>
  )
}
export default App