
import AppRouter from "./AppRouter"
import Navbar from "../Navbar"
import Footer from "../Footer"
const Layout =()=>{
    return<>
    <header><Navbar/></header>
    <main> <AppRouter/>  </main>
    <footer><Footer/></footer>
    </>
}
export default Layout