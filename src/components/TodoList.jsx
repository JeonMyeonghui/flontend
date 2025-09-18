import { useState, useEffect } from 'react';
import { getTodos, deleteAllTodos } from '../api/todoApi';
import TodoItem from './TodoItem';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    completed: '',
    priority: '',
    search: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
    dueSoon: false
  });
  const [pagination, setPagination] = useState({});
  const [stats, setStats] = useState({});

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await getTodos(filters);
      setTodos(response.data);
      setPagination(response.pagination);
      setStats(response.stats);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1 // 필터 변경 시 첫 페이지로
    }));
  };

  const handlePageChange = (newPage) => {
    setFilters(prev => ({
      ...prev,
      page: newPage
    }));
  };

  const handleTodoUpdate = (updatedTodo) => {
    setTodos(prev => 
      prev.map(todo => 
        todo._id === updatedTodo._id ? updatedTodo : todo
      )
    );
  };

  const handleTodoDelete = (todoId) => {
    setTodos(prev => prev.filter(todo => todo._id !== todoId));
  };

  const handleTodoAdd = (newTodo) => {
    setTodos(prev => [newTodo, ...prev]);
  };

  const handleDeleteAll = async () => {
    if (window.confirm('정말로 모든 할일을 삭제하시겠습니까?')) {
      try {
        await deleteAllTodos();
        setTodos([]);
        fetchTodos(); // 통계 업데이트를 위해 다시 로드
      } catch (error) {
        alert('삭제 중 오류가 발생했습니다: ' + error.message);
      }
    }
  };

  const clearFilters = () => {
    setFilters({
      page: 1,
      limit: 10,
      completed: '',
      priority: '',
      search: '',
      sortBy: 'createdAt',
      sortOrder: 'desc',
      dueSoon: false
    });
  };

  if (loading) {
    return <div className="loading">할일을 불러오는 중...</div>;
  }

  return (
    <div className="todo-list">
      <div className="todo-header">
        <h1>할일 관리</h1>
        <div className="stats">
          <span>전체: {stats.total || 0}</span>
          <span>완료: {stats.completed || 0}</span>
          <span>미완료: {stats.pending || 0}</span>
        </div>
      </div>

      <div className="filters">
        <div className="filter-row">
          <input
            type="text"
            placeholder="할일 검색..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="search-input"
          />
          
          <select
            value={filters.completed}
            onChange={(e) => handleFilterChange('completed', e.target.value)}
            className="filter-select"
          >
            <option value="">모든 상태</option>
            <option value="false">미완료</option>
            <option value="true">완료</option>
          </select>

          <select
            value={filters.priority}
            onChange={(e) => handleFilterChange('priority', e.target.value)}
            className="filter-select"
          >
            <option value="">모든 우선순위</option>
            <option value="high">높음</option>
            <option value="medium">보통</option>
            <option value="low">낮음</option>
          </select>

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={filters.dueSoon}
              onChange={(e) => handleFilterChange('dueSoon', e.target.checked)}
            />
            마감 임박 (3일 이내)
          </label>

          <button onClick={clearFilters} className="clear-filters-btn">
            필터 초기화
          </button>
        </div>

        <div className="sort-row">
          <select
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="sort-select"
          >
            <option value="createdAt">생성일</option>
            <option value="dueDate">마감일</option>
            <option value="priority">우선순위</option>
            <option value="title">제목</option>
          </select>

          <select
            value={filters.sortOrder}
            onChange={(e) => handleFilterChange('sortOrder', e.target.value)}
            className="sort-select"
          >
            <option value="desc">내림차순</option>
            <option value="asc">오름차순</option>
          </select>

          <button onClick={handleDeleteAll} className="delete-all-btn">
            모든 할일 삭제
          </button>
        </div>
      </div>

      {error && (
        <div className="error">
          오류: {error}
          <button onClick={fetchTodos} className="retry-btn">다시 시도</button>
        </div>
      )}

      <div className="todos">
        {todos.length === 0 ? (
          <div className="no-todos">
            {filters.search || filters.completed || filters.priority || filters.dueSoon
              ? '검색 조건에 맞는 할일이 없습니다.'
              : '등록된 할일이 없습니다.'
            }
          </div>
        ) : (
          todos.map(todo => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onUpdate={handleTodoUpdate}
              onDelete={handleTodoDelete}
            />
          ))
        )}
      </div>

      {pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => handlePageChange(filters.page - 1)}
            disabled={filters.page <= 1}
            className="page-btn"
          >
            이전
          </button>
          
          <span className="page-info">
            {filters.page} / {pagination.totalPages} 페이지
            (총 {pagination.totalItems}개)
          </span>
          
          <button
            onClick={() => handlePageChange(filters.page + 1)}
            disabled={filters.page >= pagination.totalPages}
            className="page-btn"
          >
            다음
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoList;


