import React from 'react'
import people from '../../assets/people.png'
import Ai from '../../assets/mask.png'
import './Header.css'
import './responsive.css'

const Header = () => {
 return(
    <div className='gpt3_header section_padding' id='home'>  

  <div className='gpt3_header-content'>
    <h1 className='gradient_text'>
   Let's build something amazing with GPT-3 OpenAI
    </h1>

    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit laboriosam ullam alias quam molestias error minima, ipsa libero. Animi asperiores quae voluptatum odit accusamus natus voluptas, labore architecto dolore! Veritatis aliquid nesciunt corrupti quisquam ut voluptatem aut!</p>

    <div className='gpt3_header-content_input'>
      <input type='email' placeholder='Your email address'/>
      <button type='button'>Get Started</button>
    </div>

    <div className='gpt3_header-content_people'>
      <img src={people}/>
  
    <p>Lorem ipsum dolor, 1600 peopol sit amet consectetur adipisicing elit. Cupiditate, id? lest 24 hars</p>
     </div>
  </div>
 
  <div className='gpt3_header-image'>
    <img src={Ai} />
  </div>

  </div>
 )
}

export default Header
