import React from 'react'
import HeroSection from '../components/HeroSection/HeroSection'
import IndianCuisine from '../components/IndianCuisine/IndianCuisine'
import SpecialOffers from '../components/SpecialOffers/SpecialOffers'
import NewDishes from '../components/NewDishes/NewDishes'
const Home = () => {
  return (
    <div>
      <HeroSection/>
      <IndianCuisine/>
      <NewDishes/>
      <SpecialOffers/>
    </div>
  )
}

export default Home
