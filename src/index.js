import ReactDOM from 'react-dom/client';
import "./style.css";
import Navbar from "./components/navbar"
import Search from "./components/search"
import Products from "./components/products"
import About from "./components/about"
import Footer from "./components/footer"
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <div>
        <Navbar></Navbar>
        <Search></Search>
        <Products></Products>
        <About></About>
        <Footer></Footer>
    </div>
);