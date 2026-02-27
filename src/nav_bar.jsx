import React from 'react'
import { FaMoon } from 'react-icons/fa'
import Logo from "../src/assets/ben10/logo.jpeg"
import ben10 from "../src/assets/ben10/ben 10.jpeg"
import Aliens from './aliens'
import Footer from './footer'

export default function Navbar() {
  return (
    <div>
     <header className='header'>
      <img src={Logo} alt="Logo" className='Logo' />
      <nav className='navSection'>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#characters">Characters</a>
      </nav>
      <FaMoon className='mode'></FaMoon>
     </header>
     <section id='home' className='introduction'>
      <div>
        <img src={ben10} alt="ben10" className='ben10'/>
      </div>
      <div className='home-about'>
        <h2>Ben 10 Omniverse</h2>
        <p className='intro-about'>Ben 10 (2005 animated series) is an American animated television show created by Duncan Rouleau, Joe Casey, Joe Kelly, and Steven T. Seagle for Cartoon Network. It follows 10-year-old Ben Tennyson, who discovers an alien device called the Omnitrix that allows him to transform into various extraterrestrial heroes. The series became a cornerstone of mid-2000s action animation and spawned an enduring multimedia franchise.</p>

        <a href="#characters">
          <button className="button">Explore Aliens</button>
        </a>
      </div>
     </section>

     <section id='about' className='features'>
      <div className='facts'>
        <h3>Key Facts</h3>
        <ol>
          <li><b>Original run:</b> 2005-2008</li>
          <li><b>Network:</b> Cartoon Network</li>
          <li><b>Seasons:</b> 4 (52 episodes) </li>
          <li><b>Main Character:</b> Ben Tennyson</li>
          <li><b>Creators:</b> "Man of Action" collective (Rouleau, Casey, Kelly, Seagle)</li>
        </ol>
        <h3>Premise and Characters</h3>
        <p className='intro-about'>During a summer road trip with his cousin Gwen and Grandpa Max, Ben discovers the Omnitrix, a watch-like alien device that grants him the power to become ten different alien heroes, each with unique abilities. Together, the trio battles villains such as the warlord Vilgax and prevents intergalactic threats while exploring themes of responsibility and heroism.</p>
        <h3>Production and Style</h3>
        <p className='intro-about'>Produced by Cartoon Network Studios, the series blended sci-fi adventure, humor, and family dynamics. Its visual style combined bold character designs with energetic action sequences. Voice performances by Tara Strong (Ben), Paul Eiding (Max), and Meagan Smith (Gwen) were central to its appeal.</p>
        <h3>Legacy and Influence</h3>
        <p className='intro-about'>Ben 10 achieved strong ratings and merchandise success, launching several sequels including Ben 10: Alien Force and Ben 10: Ultimate Alien, TV movies, comics, and a 2016 reboot. The original 2005 series is remembered for introducing a compelling sci-fi concept to children’s television and establishing Cartoon Network’s longest-running superhero property.</p>
      </div>
     </section>
     <section id='characters' className='alien-gallery'>
      <div className='gallery'>
        <h3>Alien Gallery</h3>
        <Aliens/>
        <Footer  />
      </div>
     </section>
    </div>
  )
}
