import React from 'react'
import '../../styles/Button3.css';
const Button3 = () => {
  return (
<div className="center">
  <button className="btn3">
    <svg viewBox="0 0 150 50" height="50px" width="150px" class="svg">
      <polyline className="bg-line" points="149,1 149,49 1,49 1,1 149,1"></polyline>
      <polyline className="hl-line" points="149,1 149,49 1,49 1,1 149,1"></polyline>
    </svg>
    <span>SOLVE</span>
  </button>
</div>


  )
}

export default Button3