function CounterControls({ increment, decrement }) {
  return (
    <div>
      <button onClick={decrement}>-</button>
      <button onClick={increment}>+</button>
    </div>
  )
}

export default CounterControls
