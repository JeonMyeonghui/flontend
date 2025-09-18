import { useNavigate } from 'react-router-dom';
import AddTodo from '../components/AddTodo';

const AddTodoPage = () => {
  const navigate = useNavigate();

  const handleTodoAdd = (newTodo) => {
    // 할일 추가 후 할일 목록 페이지로 이동
    navigate('/todos');
  };

  return (
    <div className="add-todo-page">
      <div className="page-header">
        <h1>새 할일 추가</h1>
        <button 
          onClick={() => navigate('/todos')} 
          className="back-btn"
        >
          ← 할일 목록으로 돌아가기
        </button>
      </div>
      <AddTodo onAdd={handleTodoAdd} />
    </div>
  );
};

export default AddTodoPage;


