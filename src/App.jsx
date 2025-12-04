import DrawerAppBar from "./assets/components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import "./index.css";
import Login from "./pages/Login";
import Home from "./pages/Home";
import UsersList from "./pages/UsersList";
import Registration from './pages/RegistrationScreen'
import RegistrationScreen from "./pages/RegistrationScreen";

function App() {
  return (
    <BrowserRouter>
      <DrawerAppBar />
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Contact" element={<Contact />} />
         <Route path="/UsersList" element={<UsersList/>} />
          <Route path="/Login" element={<Login/>} />
          <Route path="/Registration" element={<RegistrationScreen/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
