import React from 'react'

const OnScroll = () => {

    function onScrolling(elem){
        let axis = elem.deltaY
        if(axis>0){
            console.log("Scrolling down...")
        } else{
            console.log("Scrolling up....")
        }
    }

  return (
    <>
    <div onWheel={(elem) => {
        onScrolling(elem)
    }}>
        <div className="page1 pages">page1</div>
        <div className="page2 pages">page2</div>
        <div className="page3 pages">page3</div>
    </div>
    </>
  )
}

export default OnScroll