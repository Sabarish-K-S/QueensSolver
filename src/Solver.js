class Solver{
    constructor(board, row, col) {
    this.board = board;
    this.row = row;
    this.col = col;

    this.set1 = new Set();
    this.set2 = new Set();
  }
  solve() {
    const tempBoard = Array.from(
      { length: this.row },
      () => Array(this.col).fill(0)
    );

    for (let i = 0; i < this.row; i++) {
      for (let j = 0; j < this.col; j++) {
        this.set1.add(this.board[i][j]);
      }
    }
    this.dfs(0, tempBoard);
    console.log(this.set1);
    
    return tempBoard;
  }
  dfs(i,tempBoard){
    if (this.set1.size === this.set2.size) {
      return true;
    }

    if (i >= this.row) return false;
    for (let r = 0; r < this.col; r++) {
      if (!this.set2.has(this.board[i][r]) &&
          this.canPlaceQueen(i, r, tempBoard)) {
        this.set2.add(this.board[i][r]);
        tempBoard[i][r] = 1;

        if (this.dfs(i + 1, tempBoard)) {
          return true;
        }
        this.set2.delete(this.board[i][r]);
        tempBoard[i][r] = 0;
      }
    }
    return this.dfs(i+1,tempBoard);
  }
  canPlaceQueen(i, j, tempBoard) {
     tempBoard[i][j]=0;
    //  console.log("canPlace()");

     if(i+1<this.row && j+1<this.col && tempBoard[i+1][j+1]==1){
      return false;
     }

     if(i-1>=0 && j-1>=0 && tempBoard[i-1][j-1]==1){
      return false;
     }

     if(i-1>=0 && j+1<this.col && tempBoard[i-1][j+1]==1){
      return false;
     }
     if(i+1<this.row && j-1>=0 && tempBoard[i+1][j-1]==1){
      return false;
     }
     let a=i;
     let b=j;
     //bottom-right-diagonal
     while(a<this.row && b<this.col){
      if(tempBoard[a][b]==1) return false;
      a=a+1;
      b=b+1;
     }
     a=i;
     b=j;
     //DOWN
     for(let r=i;r<this.row;r++){
       if(tempBoard[r][j]==1){
        return false;
       }
     }
     //UP
     for(let r=i;r>=0;r--){
        if(tempBoard[r][j]==1){
        return false;
       }
     }
     //RIGHT
     for(let r=j;r<this.col;r++){
        if(tempBoard[i][r]==1){
        return false;
       }
     }
     //LEFT
     for(let r=j;r>=0;r--){
        if(tempBoard[i][r]==1){
        return false;
       }
     }
     return true;
  }
}
export default Solver;