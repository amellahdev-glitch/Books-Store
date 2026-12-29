import "./App.css";
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
// import ShowBooks from './pages/ShowBooks'
import CreateBooks from './pages/CreateBooks'
// import UpdateBook from './pages/Updatebook'
// import DeleteBook from './pages/DeleteBook'


function App() {
  return (<>
    <Routes>
      <Route path='/' element={<Home />} />
      {/* <Route path='/books' element={<ShowBooks />} /> */}
      <Route path='/books/create' element={<CreateBooks />} />
      {/* <Route path='/books/update/:id' element={<UpdateBook />} /> */}
      {/* <Route path='/books/delete/:id' element={<DeleteBook />} />   */}
    </Routes>
  </>);
}

export default App;
