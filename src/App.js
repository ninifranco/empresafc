
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home"
import Servicos from "./pages/Servicos"
import Contato from "./pages/Contato"

const App = () => {
  return(
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/"element={<Home/>} />
          <Route path="/servicos" element={<Servicos/>}/>
          <Route path="/contato" element={<Contato/>}/>
          <Route path="*" element={<div>Página não encontrada!</div>}/>
        </Routes>
      </BrowserRouter>
</div>
  )
}

export default App