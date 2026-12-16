import Company from './components/Company'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Panels from './components/Panels'
import Work from './components/Work'

const App = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Work />
      <Panels />
      <Company />
      <Contact />
    </main>
    <Footer />
  </>
)

export default App
