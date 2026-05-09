import Hero from '../components/sections/Hero'
import TrustBar from '../components/sections/TrustBar'
import ProductCarousel from '../components/sections/ProductCarousel'
import FeaturedProduct from '../components/sections/FeaturedProduct'
import FeaturedProduct2 from '../components/sections/FeaturedProduct2'
import FeaturedProduct3 from '../components/sections/FeaturedProduct3'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ProductCarousel />
      <FeaturedProduct />
      <FeaturedProduct2 />
      <FeaturedProduct3 />
    </>
  )
}
