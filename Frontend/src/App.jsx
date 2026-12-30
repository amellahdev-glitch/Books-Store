import "./App.css";
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CreateBooks from './pages/CreateBooks'
// import UpdateBook from './pages/Updatebook'
import DeleteBook from './pages/DeleteBook'


function App() {
  return (<>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/create' element={<CreateBooks />} />
      {/* <Route path='/books/update/:id' element={<UpdateBook />} /> */}
      <Route path={`/delete/:id`} element={<DeleteBook />} />  
    </Routes>
  </>);
}

export default App;
