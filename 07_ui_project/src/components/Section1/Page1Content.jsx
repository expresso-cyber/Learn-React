import LeftContent from "./LeftContent"
import RightContent from "./RightContent"

const Page1Content = () => {
  return (
    <>
    <div className='bg-cyan-300 h-[87vh] py-3 px-20 flex gap-10 items-center' >
      <LeftContent />
      <RightContent />
    </div>
    </>
  )
}

export default Page1Content