import './App.css';
import Abonnement from './screens/Abonnement';
import Entrainement from './screens/Entrainement';
import EntrainementCE from './screens/EntrainementCE';
import Home from './screens/Home';
import ResultatCE from './screens/ResultatCE/index.js';
import ResultatCO from './screens/ResultatCO/index.js';
import TestCE from './screens/TestCE';
import TestEE from './screens/TestEE';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ReponseCE from './screens/ReponseCE/index.js';
import EntrainementCO from './screens/EntrainementCO/index.js';
import TestCO from './screens/TestCO/index.js';
import CoursEE from './screens/coursEE/index.js';
import CoursEO from './screens/CoursEO/index.js';
import ReponseCO from './screens/ReponseCO/index.js';
import Inscription from './screens/Inscription/index.js';
import Connexion from './screens/Connexion/index.js';
import GlobalTestCe from './screens/GlobalTestCe/index.js';
import GlobalTestCo from './screens/GlobalTestCo/index.js';



function RouteApp() {
  return (
      <BrowserRouter>
      
          <Routes>
            <Route path="/">
              <Route index element={<Home />} />
              <Route path="pack" element={<Abonnement />} />
              <Route path="entrainement" element={<Entrainement />} />

              <Route path="entrainement/ce" element={<EntrainementCE />} />
              <Route path="entrainement/ce/test" element={<GlobalTestCe />} />
              <Route path="entrainement/ce/resultat" element={<ResultatCE />} />             
              <Route path="entrainement/ce/reponseCe" element={<ReponseCE />} />

              <Route path="entrainement/co" element={<EntrainementCO />} />
              <Route path="entrainement/co/test" element={<GlobalTestCo />} />
              <Route path="entrainement/co/resultat" element={<ResultatCO />} />
              <Route path="entrainement/co/reponseCo" element={<ReponseCO />} />

              <Route path="cours/ee" element={<CoursEE />} />
              <Route path="entrainement/ee/test01" element={<TestEE />} />

              <Route path='inscription' element={<Inscription />} />
              <Route path='connexion' element={<Connexion />} />

              

              <Route path="cours/eo" element={<CoursEO />} />

              
            </Route>
          </Routes>
      
      </BrowserRouter>
  );
}

export default RouteApp;
