import React from 'react'

const OnMouseMove = () => {
  return (
    <>
    <div onMouseMove={(elem) => {
        console.log(elem.pageY)
    }} 
    className="box">
    </div>
    </>
  )
}

export default OnMouseMove