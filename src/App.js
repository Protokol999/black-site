import './App.css';
import { About } from './components/about';
import { Company } from './components/company';
import { Contact } from './components/contact';
import { Crypto } from './components/crypto';
import { Footer } from './components/footer';
import { Gravity } from './components/gravity';
import { Main } from './components/main';
import { Navbar } from './components/navbar';
import { Partnerts } from './components/partnerts';

function App() {
  return (
    <div className='App'>
      <Navbar />
      <Main />
      <About />
      <Crypto />
      <Partnerts />
      <Company />
      <Gravity />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
