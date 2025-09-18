import { useState } from 'react';
import { updateTodo, deleteTodo, toggleTodo } from '../api/todoApi';

const TodoItem = ({ todo, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: todo.title,
    description: todo.description || '',
    priority: todo.priority,
    dueDate: todo.dueDate ? new Date(todo.dueDate).toISOString().split('T')[0] : '',
    tags: todo.tags ? todo.tags.join(', ') : ''
  });

  const handleToggle = async () => {
    try {
      const response = await toggleTodo(todo._id);
      onUpdate(response.data);
    } catch (error) {
      alert('상태 변경 중 오류가 발생했습니다: ' + error.message);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      const updateData = {
        ...editData,
        tags: editData.tags ? editData.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : []
      };
      
      const response = await updateTodo(todo._id, updateData);
      onUpdate(response.data);
      setIsEditing(false);
    } catch (error) {
      alert('수정 중 오류가 발생했습니다: ' + error.message);
    }
  };

  const handleCancel = () => {
    setEditData({
      title: todo.title,
      description: todo.description || '',
      priority: todo.priority,
      dueDate: todo.dueDate ? new Date(todo.dueDate).toISOString().split('T')[0] : '',
      tags: todo.tags ? todo.tags.join(', ') : ''
    });
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('정말로 이 할일을 삭제하시겠습니까?')) {
      try {
        await deleteTodo(todo._id);
        onDelete(todo._id);
      } catch (error) {
        alert('삭제 중 오류가 발생했습니다: ' + error.message);
      }
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ff4757';
      case 'medium': return '#ffa502';
      case 'low': return '#2ed573';
      default: return '#747d8c';
    }
  };

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
      <div className="todo-header">
        <div className="todo-checkbox">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
          />
        </div>
        
        {isEditing ? (
          <div className="todo-edit-form">
            <input
              type="text"
              value={editData.title}
              onChange={(e) => setEditData({...editData, title: e.target.value})}
              className="edit-title"
              placeholder="할일 제목"
            />
            <textarea
              value={editData.description}
              onChange={(e) => setEditData({...editData, description: e.target.value})}
              className="edit-description"
              placeholder="설명 (선택사항)"
              rows="2"
            />
            <div className="edit-options">
              <select
                value={editData.priority}
                onChange={(e) => setEditData({...editData, priority: e.target.value})}
                className="edit-priority"
              >
                <option value="low">낮음</option>
                <option value="medium">보통</option>
                <option value="high">높음</option>
              </select>
              <input
                type="date"
                value={editData.dueDate}
                onChange={(e) => setEditData({...editData, dueDate: e.target.value})}
                className="edit-due-date"
              />
              <input
                type="text"
                value={editData.tags}
                onChange={(e) => setEditData({...editData, tags: e.target.value})}
                className="edit-tags"
                placeholder="태그 (쉼표로 구분)"
              />
            </div>
            <div className="edit-buttons">
              <button onClick={handleSave} className="save-btn">저장</button>
              <button onClick={handleCancel} className="cancel-btn">취소</button>
            </div>
          </div>
        ) : (
          <div className="todo-content">
            <h3 className="todo-title">{todo.title}</h3>
            {todo.description && (
              <p className="todo-description">{todo.description}</p>
            )}
            <div className="todo-meta">
              <span 
                className="priority-badge"
                style={{ backgroundColor: getPriorityColor(todo.priority) }}
              >
                {todo.priority === 'high' ? '높음' : 
                 todo.priority === 'medium' ? '보통' : '낮음'}
              </span>
              {todo.dueDate && (
                <span className={`due-date ${isOverdue ? 'overdue' : ''}`}>
                  마감: {new Date(todo.dueDate).toLocaleDateString()}
                </span>
              )}
              {todo.tags && todo.tags.length > 0 && (
                <div className="tags">
                  {todo.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {!isEditing && (
        <div className="todo-actions">
          <button onClick={handleEdit} className="edit-btn">수정</button>
          <button onClick={handleDelete} className="delete-btn">삭제</button>
        </div>
      )}
    </div>
  );
};

export default TodoItem;


