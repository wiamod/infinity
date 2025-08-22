import React from 'react'
import HomeHero from '../components/HomeHero'
import Swiper from '../components/Swiper'
import Trully from '../components/Trully'
import Comfort from '../components/Comfort'
import Proffesionallar from '../components/Proffesionallar'
import Arrivals from '../components/Arrivals'
import OurFavoraites from '../components/OurFavoraites'
import MijozFikri from '../components/MijozFikri'
import MahqIshonchi from '../components/MahqIshonchi'
import ServerAvzalliklari from '../components/ServerAvzalliklari'
import XususiyBlog from '../components/XususiyBlog'
import AichidaFrasm from '../components/AichidaFrasm'



function HomePage() {
  return (
    <main>
      <HomeHero />
      <Swiper />
      <Trully />
      <Comfort />
      <Proffesionallar />
      <Arrivals />
      <OurFavoraites />
      <MijozFikri />
      <MahqIshonchi />
      <ServerAvzalliklari />
      <XususiyBlog />
      <AichidaFrasm />
    </main>
  )
}

export default HomePage

