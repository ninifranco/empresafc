import './Navbar.css';
import { Link } from "react-router-dom";

 
const NavBar = () =>{
    return (
        <div className='navbar'>
            <Link className='nav-list' to="/">Home</Link>&nbsp;&nbsp;&nbsp;&nbsp;
            <Link className='nav-list' to="/servicos">Serviços</Link>&nbsp;&nbsp;&nbsp;&nbsp;
            <Link className="nav-list" to="/contato">Contatos</Link>

        </div>
    )
}
 
export default NavBar
 