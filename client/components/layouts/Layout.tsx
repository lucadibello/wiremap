import SidebarWithHeader from "./SidebarWithHeader";

interface LayoutProps {
  children: React.ReactNode;
}


const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <SidebarWithHeader>
        <main>{children}</main>
      </SidebarWithHeader>
    </>
  )
}

export default Layout