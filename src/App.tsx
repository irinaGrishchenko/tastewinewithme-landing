import { Capabilities } from './components/Capabilities'
import { Concept } from './components/Concept'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Login } from './components/Login'
import { Navbar } from './components/Navbar'

export default function App() {
  if (window.location.pathname === '/login') {
    return <Login />
  }

  return (
    <div className="min-h-screen bg-oxblood font-sans text-champagne">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Concept />
        <HowItWorks />
        <Capabilities />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
