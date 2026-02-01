import React from 'react'
import { useState,useEffect } from 'react'
import './styles/QueensGame.css'
import ColourPlate from './ColourPlate'
import SolveButton from './components/buttons/SolveButton'
import Button2 from './components/buttons/Button2'
import queen from './assets/queen.png'
import Button3 from './components/buttons/Button3'
import Solver from './Solver'
import { GiChessQueen } from "react-icons/gi";

const QueensGame = () => {
  const [row, setRow] = useState(9)
  const [col, setCol] = useState(9)
  const [board, setBoard] = useState([])
  const colours=['rgb(255,0,0)','rgb(255,165,0)','rgb(255,255,0)',
                 'rgb(255,0,127)','rgb(255,192,203)','rgb(165,42,42)',
                 'rgb(0,255,0)','rgb(0,255,255)','rgb(0,0,255)',
                 'rgb(114, 125, 247)','rgb(205, 87, 255)','rgb(128,0,128)','rgb(128,128,128)'];
  const [isSolved,setIsSolved]=useState(false)

  useEffect(() => {
    const newBoard = Array.from({ length: row }, () =>
      Array.from({ length: col }, () => 0)
    );
    setBoard(newBoard);
  }, [row, col]);

  useEffect(() => {
  console.log("board updated:", board);
}, [board]);


  const changeState=(e,i,j)=>{
    const newBoard=[...board];
    if(e.target.value>0 && e.target.value<14){
      newBoard[i][j]=e.target.value;
      setBoard(newBoard);
    }
    else{
      newBoard[i][j]=0;
      setBoard(newBoard);
    }
  }

  const solveGame=()=>{
    for(let i=0;i<row;i++){
      for(let j=0;j<col;j++){
        if(board[i][j]>13 || board[i][j]<0 || board[i][j]==0){
          alert("Invalid Input! Please enter values between 1 and 13.");
          return;
        }
      }
    }
    const solver=new Solver(board,row,col);
    const res=solver.solve();
    console.log("res: "+res);
    
    setBoard(res);
    setIsSolved(true);
  }

  return (
    <>
      <div className='buttons'>
        <div className='rowButton'>
          <h4>Rows </h4>
          <div className='btnContainer'>
            <button className='btndec' onClick={()=>setRow((prev)=>prev-1>=1?prev-1:prev)}>-</button>
            <div className='num'>{row}</div>
            <button className='btninc' onClick={()=>setRow((prev)=>prev+1<=12?prev+1:prev)}>+</button>
          </div>
        </div>
        <div className='rowButton'>
          <h4>Columns </h4>
          <div className='btnContainer'>
            <button className='btndec' onClick={()=>setCol((prev)=>prev-1>=1?prev-1:prev)}>-</button>
            <div className='num'>{col}</div>
            <button className='btninc' onClick={()=>setCol((prev)=>prev+1<=12?prev+1:prev)}>+</button>
          </div>
        </div>
      </div>
      <div className='grid'>
           {board.map((row,i)=>(
          <div className='row'>
            {row.map((col,j)=>(
              isSolved ? (<div key={`${i}-${j}`} className='divCell' style={{backgroundColor: board[i][j]==1?"green":"red"}}>
                 {board[i][j]==1 && <GiChessQueen className='queen-icon'/>}
              </div>)
              :(<input key={`${i}-${j}`} style={{color:"white", 
                backgroundColor: board[i][j]!=0 ? colours[board[i][j]-1] : 'transparent'}}
                type='number' className='cell' onChange={(e)=>changeState(e,i,j)}/>)
            ))}
          </div>
        ))}
      </div><br/><br/><br/>
      <div className='solveBtn'>
        <div onClick={solveGame}>
          <Button2/>
        </div>
        {/* <Button3/> */}
      </div>
      <div className='mobilePlate'><ColourPlate/></div>
      <div className='plate'><ColourPlate/></div>
    </>

  )

}
export default QueensGame