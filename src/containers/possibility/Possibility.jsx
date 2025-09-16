import React from 'react'
import possibilityImg from '../../assets/possibility.png'
import './Possibilty.css'
import './responsive.css'

const Possibility = () => {
  return (
    <div className='gpt3_possibility section_padding' id='possibility'>

      <div className='gpt3_possibility-image'>
        <img src={possibilityImg} alt='possibility'/>
      </div>

      <div className='gpt3_possibility-content'>
        <h4>Request Access to Get started</h4>
        <h1 className='gradient_text'>Possibilities are beyond your imaginations</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate earum atque, ullam esse magnam alias! Itaque neque dignissimos non deserunt?ullam esse magnam, dolor sit amet consectetur adipisicing elit</p>
        <h4>Request Access</h4>
      </div>
    </div>
  )
}

export default Possibility
