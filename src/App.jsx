import Square from "./component/Square"

function App() {



  const renderSquares = () =>{
      const squares = [];
      
      
      for(let row = 1 ; row <= 8  ; row++){
        for(let col = 1 ; col <=8 ; col++){
            squares.push(<Square color={(row + col)%2===0 ? "bg-green-700" : "bg-green-300"}/>)
        }
      }

      return squares;
  }

  return (
    <div className="mt-8 ml-100 w-[640px]">
         <h1 className="font-bold text-center text-2xl">Chess.com</h1>
         
         <div className="flex w-[640px] gap-0 flex-wrap ">
            
            {renderSquares()}

         </div>
   
    </div>
  )
}

export default App
