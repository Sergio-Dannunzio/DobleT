import AnnouncementBar from '../components/layout/AnnouncementBar'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import BottomNav from '../components/layout/BottomNav'
import { Outlet } from 'react-router-dom'

export default function MainLayout() {
  // TODO: replace with cart store
  const cartCount = 2

  return (
    <>
      <AnnouncementBar />
      <Header cartCount={cartCount} />

      {/* top padding: 80px (header height) */}
      <main className="pb-16 md:pb-0" style={{ paddingTop: '80px' }}>
        <Outlet />
      </main>

      <Footer />
      <BottomNav />

    </>
  )
}
