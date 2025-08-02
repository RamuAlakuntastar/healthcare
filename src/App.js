import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FindDoctors from './components/FindDoctors';
import About from './components/About';
import Contact from './components/Contact';
import Header from './components/Header'; 
import Bookappointment from './components/Bookappointment';
import Confirme from './components/Confirme';
import './App.css';

const App = () => (
  <BrowserRouter>
    <Header /> 
    <Routes>
      <Route path="/" element={<FindDoctors />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/doctor/:id" element={<Bookappointment />} /> 
      <Route path="/conformed" element={<Confirme/>}/>
    </Routes>
  </BrowserRouter>
);

export default App;
