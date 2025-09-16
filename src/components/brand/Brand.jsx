import React from 'react'
import {
  Google, Slack, Atlassian, Dropbox, Shopify, Gemini, Clipdrop, Midjourney
} from './import';
import './Brand.css';

const Brand = () => {
  return (
    <div className='gpt3_brand section_padding'>
      
      <div>
        <img src={Google} />
      </div>

      <div>
        <img src={Slack} />
      </div>

      <div>
        <img src={Atlassian} />
      </div>

      <div>
        <img src={Dropbox} />
      </div>

      <div>
        <img src={Shopify} />
      </div>


      <div>
        <img src={Gemini} height={30}/>
      </div>

      <div>
        <img src={Clipdrop} height={75} />
      </div>

      <div>
        <img src={Midjourney} height={40}/>
      </div>

    </div>
     
  )
}

export default Brand