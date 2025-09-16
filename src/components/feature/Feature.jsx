import React from 'react'
import './Feature.css'
import './responsive.css'

const Feature = (props) => {
  return (
    <div className='gpt3_features-container_feature'>

      <div className='gpt3_features-container_feature-title'>
        <div />
        <h1>{props.title}</h1>
      </div>

      <div className='gpt3_features-container_feature-text'>
        <div />
        <p>{props.text}</p>
      </div>

    </div>
  )
}

export default Feature
