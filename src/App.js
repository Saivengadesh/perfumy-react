import Navbar from "./components/Navbar";
import Search from "./components/Search";
import Perfumelist from "./components/Perfumelist";
import About from "./components/About";
import Footer from "./components/Footer";

function App()
{
    return(
        <div>
    <Navbar></Navbar>
    <Search></Search>
    <Perfumelist></Perfumelist>
    <About></About>
    <Footer></Footer>
        </div>
    )
}
export default App