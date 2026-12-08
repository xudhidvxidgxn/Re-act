import Counter from './components/Counter'
import APage from './pages/APage'
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

export default function App() {
  const [id, setId] = useState('')
  
  useEffect(() => {
    // console.log('App.jsx mount')
  }, [])
  useEffect(() => {
    console.log('id값 바뀜')
  }, [id])

  return (
    <main>
      <Routes>
        <Route path='/' element={<Counter />}></Route>
        <Route path='/a' element={<APage />}></Route>
        <Route path='*' element={<div>404</div>}></Route>
      </Routes>
      {/* <span>id: </span>
      <input type="text" onChange={(e) => setId(e.target.value)} />
      <p>sdfsdf</p>
      <Counter id={id} />
      <Counter /> */}
    </main>
  )
}
