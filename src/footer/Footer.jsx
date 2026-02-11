import React from 'react'

export default function Footer() {
  return (
    <div>
      <footer className="bg-black text-light pt-5 "dir='rtl' >
  <div className="container ">

    <div className="row gy-5 " >
         <div className="col-lg-4">
        <div className="d-flex align-items-center gap-2 mb-3">
          <div className=" text-light fw-bold rounded p-2 btn-orange ">ع</div>
          <h4 className="fw-bold m-0">عدسة</h4>
        </div>

        <p className="text-secondary">
          مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين
          ونصائح عملية لتطوير مهاراتكم.
        </p>
        <div className="d-flex gap-3 mt-3">
          <a href='https://www.youtube.com/' target="_blank" className="bg-dark  rounded p-2 px-3"><i className="fa-brands fa-youtube" style={{color:" #8b8e92"}}></i></a>
          <a  href='https://www.linkedin.com/'target="_blank" className="bg-dark  rounded p-2 px-3"><i className="fa-brands fa-linkedin" style={{color:" #8b8e92"}}></i></a>
          <a href='https://github.com/' target="_blank" className="bg-dark  rounded p-2 px-3"><i className="fa-brands fa-github" style={{color:" #8b8e92"}}></i></a>
          <a href='https://x.com/X.' target="_blank" className="bg-dark  rounded p-2 px-3"><i className="fa-brands fa-x-twitter" style={{color:" #8b8e92"}}></i></a>
        </div>
      </div>
      

      <div className="col-lg-2">
        <h5 className="mb-4 fw-bold">
          التصنيفات <span className="text-warning">—</span>
        </h5>
        <ul className="list-unstyled text-secondary">
            <a href="" className='text-decoration-none text-light-emphasis'><li className="mb-2">إضاءة</li></a>
          <a href=""className='text-decoration-none text-light-emphasis'><li className="mb-2">بورتريه</li></a>
                      <a href="" className='text-decoration-none text-light-emphasis'> <li className="mb-2">مناظر طبيعية</li></a>
                               <a href="" className='text-decoration-none text-light-emphasis'> <li className="mb-2">تقنيات</li></a>
        </ul>
      </div>
      <div className="col-lg-2">
        <h5 className="mb-4 fw-bold">
          استكشف <span className="text-warning">—</span>
        </h5>
        <ul className="list-unstyled text-secondary">
         <a href="" className='text-decoration-none text-light-emphasis'> <li className="mb-2">الرئيسية</li></a>
         <a href="" className='text-decoration-none text-light-emphasis'> <li className="mb-2">المدونة</li></a>
        </ul>
      </div>
     <div className="col-lg-4">
        <h5 className="mb-4 fw-bold">
          ابقى على اطلاع <span className="text-warning">—</span>
        </h5>
        <p className="text-secondary">
          اشترك للحصول على أحدث المقالات والتحديثات.
        </p>

        <input type="email" className="form-control bg-dark border-0 text-light mb-3 py-3"
          placeholder="أدخل بريدك الإلكتروني"/>

        <button className="btn btn-orange text-light w-50 py-2 rounded-pill">
          اشترك
        </button>
      </div>

    </div>
    <hr className="border-secondary my-4"/>

    <div className="d-flex justify-content-between text-secondary pb-3 flex-wrap">
      <div>سياسة الخصوصية &nbsp;&nbsp; شروط الخدمة</div>
      <div>© 2026 عدسة . صنع بكل <i className="fa-solid fa-heart" style={{color:" #c92222"}}></i> جميع الحقوق محفوظة</div>
    </div>

  </div>
</footer>

    </div>
  )
}
