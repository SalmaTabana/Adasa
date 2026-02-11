import React, { useState ,useEffect} from 'react'
import resp from '../response/response'
import Post from '../posts/Post'
import { Link } from 'react-router-dom'
import { useNavigate , useSearchParams } from "react-router-dom";

export default function Blog() {
  let paylaod=resp
 const [searchParams,setSearchParams] = useSearchParams();
const urlCategory = searchParams.get("category");

const [category,setcategory] = useState(urlCategory || "all");
const navigate = useNavigate();
 useEffect(() => {
    const urlCat = searchParams.get("category") || "all";
   setcategory(urlCat);
  }, [searchParams]);
const changeCategory = (cat)=>{
  setSearchParams({ category: cat });
}

  const filteration =category==="all"?paylaod.posts:paylaod.posts.filter(post=>post.category===category)
  return (
    <div>
      <section className="hero-section text-light d-flex align-items-center position-relative bg-black mb-0">
  <div className="grid-overlay"></div>

  <div className="container text-center position-relative">
    <div className="">
      <span className="border border-warning rounded-pill px-4 py-2 small">
       مدونتنا••
      </span>
    </div>
    <h1 className="display-3 fw-bold mb-3">
      استكشف <span className="orange-text">مقالاتنا</span>
    </h1>
    <p className="text-secondary fs-5 col-lg-7 mx-auto ">
     اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
    </p>
  </div>
 
</section>
 <section className=' mt-0  bg-black'>

    <div className='container'>
         <div className='d-flex align-items-end mb-3'>
          <div className=''>
            <button  onClick={()=>changeCategory("all")} className={`${category==="all"?'hero-btn rounded-2 ms-3 p-2':"bg-black  rounded-2 ms-3 p-2 text-light"}`}>جميع المقالات</button>
              {paylaod.categories.map(c=><button onClick={()=>changeCategory(c.name)} className={`${category===c.name?'hero-btn rounded-2 ms-3 p-2':"bg-black rounded-2 ms-3 p-2 text-light"}`}>{c.name}</button>)}
          </div>
    </div>
 <div className='row g-3 row-cols-lg-3'>
{
  filteration.map(post=>{
 return <div>
  <Link to ={`/Pdetail/${post.slug}`}>
      <Post post={post} />
  </Link>
    
  </div>
  })
}
    </div> 
    </div>
   

</section>
 
</div>   


  )
}
