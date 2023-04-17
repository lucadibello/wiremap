import Footer from "./Footer";
import SidebarWithHeader from "./SidebarWithHeader";

interface LayoutProps {
  children: React.ReactNode;
}


const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <SidebarWithHeader>
        <main>{children}</main>
        <Footer />
      </SidebarWithHeader>
    </>
  )
}

export default Layout