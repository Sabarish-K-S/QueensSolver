import React from 'react'
import '../../styles/SolveButton.css';

const SolveButton = () => {
  return (
    <button>
  SOLVE
    <div id="clip">
        <div id="leftTop" class="corner"></div>
        <div id="rightBottom" class="corner"></div>
        <div id="rightTop" class="corner"></div>
        <div id="leftBottom" class="corner"></div>
    </div>
    <span id="rightArrow" class="arrow"></span>
    <span id="leftArrow" class="arrow"></span>
   </button>
  )
}

export default SolveButton