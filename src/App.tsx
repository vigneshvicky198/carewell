import {BrowserRouter, Routes,Route} from "react-router-dom"
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ContactSection from "./components/ContactSection";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="contact" element={<ContactSection/>}/>
      </Routes>
      <Footer />
      </BrowserRouter>      
    </div>
  );
};

export default App;