import Nav from './components/Nav'
import Hero from './components/Hero'
import StatsStrip from './components/StatsStrip'
import About from './components/About'
import Services from './components/Services'
import Products from './components/Products'
import Methodology from './components/Methodology'
import Team from './components/Team'
import Insights from './components/Insights'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <StatsStrip />
        <About />
        <Services />
        <Products />
        <Methodology />
        <Team />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
