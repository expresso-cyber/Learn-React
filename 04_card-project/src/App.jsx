import jobs from './data/jobs.json'
import Card from './components/Card';
import User from './components/User';

const App = () => {
  return (
    <>
    <div className="parent">
      {jobs.map((job)=>{
        return <Card 
        logo={job.logo} 
        company={job.company} 
        postedAt={job.postedAt} 
        title={job.title} 
        jobType={job.jobType} 
        experienceLevel={job.experienceLevel} 
        rate={job.rate} 
        location={job.location}
        />
      })}
    </div>
    </>
  )
}

export default App