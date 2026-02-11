import React from 'react'
import { useNavigate } from "react-router-dom";
export default function Post({post}) {
    const {id,title,excerpt,category,image,date,readTime,author}=post
      const navigate = useNavigate();
  return (
    <div className='' dir='rtl'>
       <div className="card h-100 bg-dark text-light border-0 rounded-4 overflow-hidden">
      <img src={image} className="card-img-top" alt={title} />
  <span
    className="position-absolute top-0 end-0 m-3 px-3 py-1 rounded-pill bg-dark text-light"
   
  >
    {category}
  </span>
      <div className="card-body d-flex flex-column">
        <small className="text-secondary mb-2">
          {date} • {readTime}
        </small>
        <h5 className="card-title fw-bold">{title}</h5>
        <p className="card-text text-secondary">
          {excerpt}
        </p>
        <div className="mt-auto d-flex justify-content-between align-items-center pt-3">
          <div className="d-flex align-items-center gap-2">
            <img
              src={author.avatar}
              alt={author.name}
              width="35"
              height="35"
              className="rounded-circle"
            />
            <div>
              <small>{author.name}</small>
              <div className="text-secondary" style={{fontSize:"12px"}}>
                {author.role}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  
    </div>
  )
}
