import React from 'react'
import Feature from '../../components/feature/Feature'
import './WhatGPT3.css'
import './responsive.css'

const WhatGPT3 = () => {
  return (
    <div className='gpt3_whatgpt3 section_margin' id='wgpt3'>

      <div className='gpt3_whatgpt3-feature'>
        <Feature
          title="What is GPT-3"
          text="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsum saepe architecto assumenda voluptatum fugit vitae natus animi perferendis eligendi repellat? ipsum dolor sit amet consectetur, adipisicing elit. Sapiente porro rem autem minima, libero eius!" />
      </div>

      <div className='gpt3_whatgpt3-heading'>
        <h1 className='gradient_text'>There are possibilities, Emmense then your imagination</h1>
        <p>Explore this space</p>
      </div>

      <div className='gpt3_whatgpt3-container'>
        <Feature
          title="chatbots"
          text="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsum saepe architecto assumenda voluptatum fugit vitae."
        />

        <Feature
          title="Knowledgebase"
          text="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsum saepe architecto assumenda voluptatum fugit vitae."
        />

        <Feature
          title="Education"
          text="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsum saepe architecto assumenda voluptatum fugit vitae."
        />


      </div>
    </div>
  )
}

export default WhatGPT3
