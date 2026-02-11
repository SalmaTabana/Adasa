import React from 'react'

export default function Nav() {
  return (
    <div >
      <nav className="navbar navbar-expand-lg bg-black fixed-top">
<div className="container">

<a className="btn btn-orange text-light p-3 rounded-5" href="/blog">ابدأ القراءة</a>

<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
<span className="navbar-toggler-icon"></span>
</button>


<div className="collapse navbar-collapse" id="nav">
<ul className="navbar-nav mx-auto mb-2 mb-lg-0 ">
  <li className="nav-item" ><a className="nav-link text-light" href="/blog">المدونة</a></li>
<li className="nav-item"><a className="nav-link active text-light" href="/">الرئيسية</a></li>
</ul>
<a className="navbar-brand fw-bold text-light" href="#">عدسة</a>
</div>
</div>
</nav>
    </div>
  )
}
