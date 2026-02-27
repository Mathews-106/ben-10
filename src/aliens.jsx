import React, { useState, useEffect } from "react"
import heatblast from "../src/assets/ben10/HEATBLAST.jpeg"
import jetray from "../src/assets/ben10/jetray.jpeg"
import fourArms from "../src/assets/ben10/GreyMatter.jpeg"
import diamondHead from "../src/assets/ben10/diamondhead.jpeg"
import xlr8 from "../src/assets/ben10/ball.jpeg"
import upgrade from "../src/assets/ben10/upgrade.jpeg"

function Aliens() {
    const aliens = [
        {
            image: heatblast,
            name: "Heatblast",
            description:
            "A living inferno from Pyros who controls intense flames and fire blasts."
        },
        {
            image: fourArms,
            name: "Grey Matter",
            description:
            'He is a small, frog-like alien from the planet Galvan Prime and belongs to the highly advanced Galvan species. While he lacks physical strength, Grey Matter possesses extraordinary intelligence — capable of solving complex problems, hacking advanced technology, engineering devices, and outsmarting powerful enemies in seconds.'
        },
        {
            image: xlr8,
            name: "RollAway",
            description:
            "Rollaway is agile and difficult to catch, using momentum and compact strength to maneuver quickly across surfaces. His design emphasizes mobility and defensive movement rather than raw power."
        },
        {
            image: diamondHead,
            name: "Diamondhead",
            description:
            "A crystal-based alien who creates weapons and shields from his body."
        },
        {
            image: upgrade,
            name: "Upgrade",
            description:
            "A techno-organic alien who merges with and enhances technology."
        }
    ]

    const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === aliens.length - 1 ? 0 : prevIndex + 1
      )
    }, 9000) 

    return () => clearInterval(interval)
  }, [aliens.length])
  return (
    <div className="slider">
      <div className="slide">
        <img src={aliens[currentIndex].image} alt={aliens[currentIndex].name} />
        <h2>{aliens[currentIndex].name}</h2>
        <p>{aliens[currentIndex].description}</p>
      </div>
    </div>
  )
}

export default Aliens
