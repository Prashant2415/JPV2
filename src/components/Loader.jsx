import React from 'react'
import loaderImage from "/loader.jpg"
import "../App.css"

const Loader = () => {
  return (
    <div className="loader-div">
      <img className="loader-img" src={loaderImage} alt="Loading" />
      <p className='fontStyle'>Loading love...</p>
    </div>
  )
}

export default Loader
