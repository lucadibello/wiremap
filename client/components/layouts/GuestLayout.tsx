import GuestHeader from './GuestHeader'

interface GuestLayoutProps {
  children: React.ReactNode
}

const GuestLayout = ({ children }: GuestLayoutProps) => {
  return (
    <>
      <GuestHeader>
        <main>{children}</main>
      </GuestHeader>
    </>
  )
}

export default GuestLayout
