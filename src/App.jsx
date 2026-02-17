import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import Header from './components/Header';
import { useState } from 'react';
import HeroSection from './components/HeroSection';
import Services from './components/Services';
import OurWork from './components/OurWork';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import {Toaster} from 'react-hot-toast';


function App() {
  const [DarkMode , setDarkMode] = useState(false);

  return (

    <>
    <div className={DarkMode && 'body'}>
      <Toaster />
        <Header DarkMode={DarkMode} setDarkMode={setDarkMode} />
        <HeroSection />
        <Services />
        <OurWork />
        <ContactUs />
        <Footer DarkMode={DarkMode}/>
      </div>
    </>
  )
}

export default App;
