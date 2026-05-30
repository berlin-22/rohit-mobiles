import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Services from './components/Services'
import Brands from './components/Brands'
import WhyUs from './components/WhyUs'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <Services />
        <Brands />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
