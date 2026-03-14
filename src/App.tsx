import { decrement, increment } from "./redux/features/counter/counterSlice";
import { useAppDispatch, useAppSelector } from "./redux/hooks";


function App() {
  const dispatch = useAppDispatch();
  const { count } = useAppSelector((state) => state.counter);
  return (
    <div>
      <h1 className="text-4xl font-bold text-blue-600" >Counter with Redux</h1>

      {/* <Button className='btn' onClick={() => dispatch(increment(3))}>Increment by 3</Button> */}

      <button className='btn' onClick={() => dispatch(increment(5))}>Increment by 5</button>
      <br />
      <button onClick={() => dispatch(increment(1))}>Increment by 1</button>
      <div className="">counter: {count} </div>
      <button onClick={() => dispatch(decrement(1))}>decrement</button>
      <button onClick={() => dispatch(decrement(5))}>decrement</button>
    </div>
  )
}

export default App
