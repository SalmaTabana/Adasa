import React from 'react'
import { useParams } from 'react-router-dom'
import resp from '../response/response'

export default function Pdetail() {
    const payload=resp
    let {slug} =useParams()
    console.log(slug);
    let item=payload.posts.find(i=>i.slug===slug)
    console.log(item)
    let {image,title,excerpt,content,category,date,readTime,author}=item
  return (
    <div>
      <div className="bg-black text-light">

      <section
        className="position-relative d-flex align-items-center"
        style={{
          height: "80vh",
          backgroundImage: `url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div
          className="position-absolute w-100 h-100"
          style={{ background: "rgba(0,0,0,.65)" }}
        ></div>

        <div className="container position-relative text-center">

          <span className="badge bg-warning text-dark mb-3">
            {category}
          </span>

          <h1 className="display-3 fw-bold mb-4">{title}</h1>

          <div className="d-flex justify-content-center gap-3 text-secondary">
            <span>{date}</span>
            <span>•</span>
            <span>{readTime}</span>
          </div>

          {/* Author */}
          <div className="d-flex justify-content-center mt-4">
            <div className="d-flex align-items-center gap-3 bg-dark p-3 rounded-4">
              <img
                src={author.avatar}
                width="60"
                height="60"
                className="rounded-circle"
              />
              <div className="text-start">
                <h6 className="mb-0">{author.name}</h6>
                <small className="text-secondary">{author.role}</small>
              </div>
            </div>
          </div>

        </div>
      </section>
      <section className="pb-5">
        <div className="container col-lg-6">
      <section className="py-5">
        <div className="container">
          <div
            className="p-4 rounded-4 text-center detailsdesign"
          >
            "{excerpt}"
          </div>
        </div>
      </section>
          {content.split("\n").map((p, i) => (
            <p key={i} className="fs-5 text-secondary mb-4">
              {p}
            </p>
          ))}

        </div>
      </section>

    </div>

    </div>
  )
}
