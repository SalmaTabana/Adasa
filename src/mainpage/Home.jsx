import React from 'react'
import { useNavigate } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import resp from '../response/response';

export default function Home() {
   const navigate = useNavigate();
   const goToCategory = (cat)=>{
  navigate(`/blog?category=${cat}`)
}
const categories = resp.categories;
const posts = resp.posts;
const latestPosts = [...posts].slice(0,3); 

  return (
    <div>
      <section className="hero-section text-light d-flex align-items-center position-relative bg-black mt-5 pt-5 pb-5">
  <div className="grid-overlay"></div>

  <div className="container text-center position-relative">
    <div className="mb-4">
      <span className="border border-warning rounded-pill px-4 py-2 small">
        مرحباً بك في عدسة ••
      </span>
    </div>
    <h1 className="display-3 fw-bold mb-3">
      اكتشف <span className="orange-text">فن</span><br/>
      التصوير الفوتوغرافي
    </h1>

    <p className="text-secondary fs-5 col-lg-7 mx-auto mb-5">
      انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
    </p>

    <div className="d-flex gap-3 justify-content-center mb-5 flex-wrap">
        <button className="btn btn-outline-light px-5 py-3 rounded-pill">
        اعرف المزيد ⓘ
      </button>
      <button className="btn hero-btn px-5 py-3 rounded-pill text-light " onClick={() => navigate("/blog")} >
       <i className="fa-solid fa-arrow-left" style={{color:" #ffffff"}}></i> استكشف المقالات
      </button>

      
    </div>

    <div className="row justify-content-center g-4 mt-3">

      <div className="col-6 col-md-3">
        <div className="stat-card rounded-4 p-4">
          <i className="fa-solid fa-pen fs-2 text-warning mb-2"></i>
          <h3 className="text-warning">6</h3>
          <small className="text-secondary">كاتب</small>
        </div>
      </div>

      <div className="col-6 col-md-3">
        <div className="stat-card rounded-4 p-4">
          <i className="fa-solid fa-folder fs-2 text-warning mb-2"></i>
          <h3 className="text-warning">4</h3>
          <small className="text-secondary">تصنيفات</small>
        </div>
      </div>

      <div className="col-6 col-md-3">
        <div className="stat-card rounded-4 p-4">
          <i className="fa-solid fa-users fs-2 text-warning mb-2"></i>
          <h3 className="text-warning">+10K</h3>
          <small className="text-secondary">قارئ</small>
        </div>
      </div>

      <div className="col-6 col-md-3">
        <div className="stat-card rounded-4 p-4">
          <i className="fa-solid fa-newspaper fs-2 text-warning mb-2"></i>
          <h3 className="text-warning">+50</h3>
          <small className="text-secondary">مقالة</small>
        </div>
      </div>

    </div>

  </div>
</section>
<section className="py-5 bg-black text-light">
  <div className="container">

    <div className="d-flex justify-content-between align-items-center mb-4">
          <button
        className=" bg-transparent orange-text rounded-3"
        onClick={() => navigate("/blog")}
      >
        ← عرض جميع المقالات
      </button>
      <div>
        <h2 className="fw-bold">أحدث المقالات</h2>
        <p className="text-secondary mb-0">محتوى جديد طازج من المطبعة</p>
      </div>

  
    </div>

    <div className="row g-4">

      {latestPosts.map(post => (
        <div className="col-md-4" key={post.slug}>
          
          <div
            dir="rtl"
            style={{cursor:"pointer"}}
            onClick={()=>navigate(`/Pdetail/${post.slug}`)}
          >
            <div className="card h-100 bg-dark text-light border-0 rounded-4 overflow-hidden">

              <img src={post.image} className="card-img-top" />

              <span className="position-absolute top-0 end-0 m-3 px-3 py-1 rounded-pill bg-dark">
                {post.category}
              </span>

              <div className="card-body d-flex flex-column">

                <small className="text-secondary mb-2">
                  {post.date} • {post.readTime}
                </small>

                <h5 className="card-title fw-bold">
                  {post.title}
                </h5>

                <p className="card-text text-secondary">
                  {post.excerpt}
                </p>

                <div className="mt-auto d-flex align-items-center gap-2 pt-3">
                  <img
                    src={post.author.avatar}
                    width="35"
                    height="35"
                    className="rounded-circle"
                  />
                  <div>
                    <small>{post.author.name}</small>
                    <div className="text-secondary" style={{fontSize:"12px"}}>
                      {post.author.role}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      ))}

    </div>
  </div>
</section>
<section className="categories-section py-5 bg-black">
        <div className="container text-center">
          <h2 className="text-light mb-4 fw-bold">استكشف حسب الموضوع</h2>
          <p className="text-secondary mb-5">
            اعثر على محتوى مصمم حسب اهتماماتك
          </p>

          <div className="row g-4 justify-content-center">
            {categories.map((cat, idx) => {
              const count = posts.filter((p) => p.category === cat.name).length;
              return (
                <div key={idx} className="col-6 col-md-3 col-lg-2">
                  <div
                    className="category-card p-4 rounded-4 bg-dark text-light d-flex flex-column align-items-center justify-content-center hover-shadow"
                    style={{ cursor: "pointer" }}
                    onClick={() => goToCategory(cat.name)}
                  >
                    <div className="icon mb-3">
                      <i className={`fa-solid ${cat.icon} fs-3 text-warning`}></i>
                    </div>
                    <h5 className="mb-1">{cat.name}</h5>
                    <small className="text-secondary">{count} مقالة</small>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="newsletter-section text-light">
  <div className="container">
    <div className=" p-5 text-center col-lg-8 mx-auto bg-black border border-2 border-black rounded-4">
      <div className="news-icon mb-4">
        <i className="fa-regular fa-envelope fs-3 text-white"></i>
      </div>
      <h2 className="fw-bold mb-3">
        اشترك في <span className="text-warning">نشرتنا الإخبارية</span>
      </h2>

      <p className="text-secondary mb-4">
        احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
      </p>
      <div className="row g-3 justify-content-center mb-4">
          <div className="col-md-3">
          <button className="btn news-btn w-100 rounded-pill">
            اشترك الآن
          </button>
        </div>
        <div className="col-md-6">
          <input
            type="email"
            className="form-control rounded-pill p-3 bg-black border border-3 border-dark"
            placeholder="أدخل بريدك الإلكتروني"
          />
        </div>

      
      </div>
      <div className="d-flex justify-content-center gap-4 text-secondary small flex-wrap">
        <span>انضم +10,000 مصور</span>
        <span>بدون إزعاج</span>
        <span>إلغاء الاشتراك في أي وقت</span>
      </div>

    </div>
  </div>
</section>



  
    </div>
  )
}
