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

      {/* top padding: 32px (announcement) + 80px (header) = 112px */}
      <main className="pb-16 md:pb-0" style={{ paddingTop: '112px' }}>
        <Outlet />
      </main>

      <Footer />
      <BottomNav />

      {/* Floating chat button */}
      <div className="fixed bottom-20 md:bottom-8 right-8 z-50">
        <button
          className="w-14 h-14 flex items-center justify-center border-2"
          style={{
            backgroundColor: 'var(--color-secondary-container)',
            color: 'var(--color-on-secondary)',
            borderColor: 'var(--color-primary)',
            boxShadow: '4px 4px 0px 0px rgba(0,0,0,1)',
            borderRadius: 0,
          }}
          aria-label="Contacto"
        >
          <span className="material-symbols-outlined fill" style={{ fontSize: '28px' }}>chat</span>
        </button>
      </div>
    </>
  )
}
