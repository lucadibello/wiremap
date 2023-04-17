import { navbarItems } from "@/util/navbar";
import Footer from "../Footer";
import Navbar from "../Navbar";

interface LayoutProps {
  children: React.ReactNode;
}


const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <Navbar links={navbarItems} />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default Layout