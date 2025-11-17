import { Header } from './Header'
import { Navbar } from './Navbar'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background-light">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6 pb-24">
        {children}
      </main>
      <Navbar />
    </div>
  )
}

