import './App.css';
import Routes from './Routes';
import { ConstantesProvider } from './constants/ConstantesContext.js';

function App() {
  return (
    <ConstantesProvider>
      <Routes/>
    </ConstantesProvider>
  );
}

export default App;
