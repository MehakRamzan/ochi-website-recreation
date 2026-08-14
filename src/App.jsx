import Nav from './components/Nav';
import Landing from './components/Landing';
import Marquee from './components/Marquee';
import About from './components/About';
import Eye from './components/Eye';
import Feature from './components/Feature';
import Cards from './components/Cards';
import Footer from './components/Footer';
function App() {
  return (
    <div className='w-full min-h-screen overflow-x-clip text-white bg-zinc-900'>
     <Nav/>
     <Landing/>
     <Marquee/>
     <About/>
     <Eye/>
     <Feature/>
     <Cards/>
     <Footer/>
    </div>
  );
}

export default App;
