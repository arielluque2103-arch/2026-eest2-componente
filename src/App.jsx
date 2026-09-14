import {BrowserRouter,Route,Link,Routes} from 'react-router-dom'

import Home from './Home/Home';
import Lista from './lista/lista';

const App = () => {
  return (
    <BrowserRouter>
      <nav>
        <ul>
          <li>
            <Link to="/">Inicio</Link>
          </li>
          <li>
            <Link to="/about">Lista</Link>
          <li>
            <Link to="/calcu">Calculadora</Link>
          </li>
         
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Lista />} />
        <Route path="/about" element={<Calcu />} />
      
      </Routes>
    </BrowserRouter>
  );
};
export default App