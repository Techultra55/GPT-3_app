import React from 'react'
import Article from '../../components/article/Article';
import { blog01, blog02, blog03, blog04, blog05, blog06, blog07, blog08, blog09, blog10, blog11, blog12 } from './imports';
import './Blog.css'
import './responsive.css'


const Blog = () => {
  return (
    <div className='gpt3_blog section_padding' id='blog'>

      <div className='gpt3_blog-heading'>
        <h1 className='gradient_text'> A lot is happening, <br /> we are blogging it</h1>
      </div>

      <div className='gpt3_blog-container'>

        <div className='gpt3_blog-container_groups'>

          <Article imgUrl={blog02} date="Sep 26, 2021" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit!" />



          <Article imgUrl={blog03} date="Sep 26, 2021" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit!" />


          <Article imgUrl={blog04} date="Sep 26, 2021" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit!" />


          <Article imgUrl={blog05} date="Sep 26, 2021" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit!" />


          <Article imgUrl={blog06} date="Sep 26, 2021" text="Lorem ipsum, dolor sit amet consectetur adipisicing elim!" />



          <Article imgUrl={blog07} date="Sep 26, 2021" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit!" />



          <Article imgUrl={blog08} date="Sep 26, 2021" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit!" />



          <Article imgUrl={blog09} date="Sep 26, 2021" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit!" />


          <Article imgUrl={blog10} date="Sep 26, 2021" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit!" />


          <Article imgUrl={blog11} date="Sep 26, 2021" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit!" />



          <Article imgUrl={blog12} date="Sep 26, 2021" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit!" />



          <Article imgUrl={blog01} date="Sep 26, 2021" text="Lorem ipsum, dolor sit amet consectetur adipisicing elit!" />


        </div>
      </div>

    </div>
  )
}

export default Blog
