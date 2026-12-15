import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'

/**
 * Shared layout shell for all portfolio pages.
 */
function MainLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-pure-black font-sans text-pure-white">
      <Navbar />
      <main className="flex w-full flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
