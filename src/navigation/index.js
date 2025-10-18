import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../screens/Home";
import Abonnement from "../screens/Abonnement";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<Home />} />
          <Route path="pack" element={<Abonnement />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
