import Hero from './sections/Hero'
import About from './sections/About'
import Products from './sections/Products'
import Portfolio from './sections/Portfolio'
import Partner from './sections/Partner'
import Footer from './sections/Footer'

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Products />
        <Portfolio />
        <Partner />
      </main>
      <Footer />
    </>
  )
}
