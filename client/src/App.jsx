import { BrowserRouter as Router } from "react-router-dom";
import MainRouter from "./MainRouter";
import ParticlesBackground from "./Component/ParticlesBackground";
import "./App.css";

const App = () => (
  <Router>
    <div id="root" className="layout-container">
      <ParticlesBackground /> {/* Fondo animado */}
      <MainRouter />
    </div>
  </Router>
);


export default App;
