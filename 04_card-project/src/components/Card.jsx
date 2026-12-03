import {Bookmark} from 'lucide-react';


const Card = (p) => {
  return (
    <>
    <div className="card">
        <div className="logo">
          <img src={p.logo} alt="" />
          <button><Bookmark /></button>
        </div>
        <div className="content">
          <h3>{p.company}<span>{p.postedAt}</span></h3>
          <h1>{p.title}</h1>
          <div className="details">
            <h3>{p.jobType}</h3> 
            <h3>{p.experienceLevel}</h3> 
          </div>
        </div>
        <div className="salary">
          <div className="left">
            <h3>{p.rate}</h3>
            <p>{p.location}</p>
          </div>
          <button>Apply now</button>
        </div>
      </div>
    </>
  )
}

export default Card