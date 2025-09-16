import React from 'react'
import './Article.css'

const Article = (props) => {
  return (
    <div className="gpt3_blog-container_article">

      <div className='gpt3_blog-container_article-image'>
        <img src={props.imgUrl} alt="blog_image" />
      </div>

      <div className='gpt3_blog-container_article-content'>
         <div>
          <p>{props.date}</p>
          <h3>{props.text}</h3>
         </div>
         <p>Read full article</p>
      </div>

    </div>
  )
}

export default Article