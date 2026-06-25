import "./Navbar.css"
import Logo from "./assets/logo.png"
function Navbar() {
  return (
    <div className="header">
        <img src={Logo} alt="logo"></img>
        <h1>SukiUU</h1>
        <div className="search-container">
            <input id="search" type="text" placeholder="Search the product"></input>
            <button>Search</button>
        </div>
        <button id ="login">Login</button>
        <button>Cart</button>
    </div>
  )
}

export default Navbar