
import FAQ from '../Components/FAQ'
import Features from '../Components/Features'
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import Navbar from '../Components/Navbar'
import Pricing from '../Components/Pricing'
import Work from '../Components/Work'

const Home = () => {
  return (
    <div>
      <Navbar />
      <Header />
      <Features/>
      <Work/>
      <Pricing/>
      <FAQ/>
      <Footer />
    </div>
  )
}

export default Home

