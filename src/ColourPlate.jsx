import React from 'react'
import './styles/ColourPlate.css'
import { useState } from 'react'
import { BiSolidRightArrow } from "react-icons/bi";
//test

const ColourPlate = () => {
  const [colours, setColours] = useState([
    {
      name: 'Red',
      colourCode: 'rgb(255,0,0)'
    },
    {
      name: 'Orange',
      colourCode: 'rgb(255,165,0)'
    },
    {
      name: 'Yellow',
      colourCode: 'rgb(255,255,0)'
    },
    {
      name: 'Rose',
      colourCode: 'rgb(255,0,127)'
    },
    {
      name: 'Pink',
      colourCode: 'rgb(255,192,203)'
    },
    {
      name: 'Brown',
      colourCode: 'rgb(165,42,42)'
    },
    {
      name: 'Green',
      colourCode: 'rgb(0,255,0)'
    },
    {
      name: 'Cyan',
      colourCode: 'rgb(0,255,255)'
    },
    {
      name: 'Blue',
      colourCode: 'rgb(0,0,255)'
    },
    {
      name: 'Blueberry',
      colourCode: 'rgb(114, 125, 247)'
    },
     {
      name: 'Violet',
      colourCode: 'rgb(205, 87, 255)'
    },
    {
      name: 'Purple',
      colourCode: 'rgb(128,0,128)'
    },
    {
      name: 'Grey',
      colourCode: 'rgb(128,128,128)'
    }
  ]);
  return (
    <>

     <div className='container'>
     
      {colours.map((colour, index) => (
        <div className='wrapperCont'>
           <div className='wrapper'>
             <h3>{index + 1}</h3>
             <div><i className='icon' style={{fontSize: '15px'}}><BiSolidRightArrow/></i></div>
             <div className='colouricn' style={{backgroundColor: colour.colourCode}}></div>
             <h4>{colour.name}</h4> 
           </div>
        </div>
      ))}
     </div>
    </>
  )
}

export default ColourPlate