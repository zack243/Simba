import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import PictureQuality from '@/components/PictureQuality'
import SmartTV from '@/components/SmartTV'
import Football from '@/components/Football'
import Gaming from '@/components/Gaming'
import Design from '@/components/Design'
import Family from '@/components/Family'
import Products from '@/components/Products'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-simba-darker">
      <Navbar />
      <Hero />
      <PictureQuality />
      <SmartTV />
      <Football />
      <Gaming />
      <Design />
      <Family />
      <Products />
      <Contact />
      <Footer />
    </main>
  )
}
