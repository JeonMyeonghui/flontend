import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import TodoList from './components/TodoList';
import AddTodoPage from './pages/AddTodoPage';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todos" element={<TodoList />} />
          <Route path="/add" element={<AddTodoPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
