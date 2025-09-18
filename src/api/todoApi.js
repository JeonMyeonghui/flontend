import API_CONFIG from '../config/api.js';

const API_BASE_URL = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.TODOS}`;

// API 요청 헬퍼 함수
const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API 요청 중 오류가 발생했습니다.');
    }

    return data;
  } catch (error) {
    console.error('API 요청 오류:', error);
    throw error;
  }
};

// 모든 할일 조회 (페이지네이션, 필터링, 검색 지원)
export const getTodos = async (params = {}) => {
  const queryParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      queryParams.append(key, value);
    }
  });

  const url = `${API_BASE_URL}?${queryParams.toString()}`;
  return apiRequest(url);
};

// 특정 할일 조회
export const getTodo = async (id) => {
  return apiRequest(`${API_BASE_URL}/${id}`);
};

// 새 할일 생성
export const createTodo = async (todoData) => {
  return apiRequest(API_BASE_URL, {
    method: 'POST',
    body: JSON.stringify(todoData),
  });
};

// 할일 수정
export const updateTodo = async (id, todoData) => {
  return apiRequest(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(todoData),
  });
};

// 할일 삭제
export const deleteTodo = async (id) => {
  return apiRequest(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
  });
};

// 할일 완료/미완료 토글
export const toggleTodo = async (id) => {
  return apiRequest(`${API_BASE_URL}/${id}/toggle`, {
    method: 'PATCH',
  });
};

// 모든 할일 삭제
export const deleteAllTodos = async () => {
  return apiRequest(API_BASE_URL, {
    method: 'DELETE',
  });
};

// 통계 정보 조회
export const getStats = async () => {
  return apiRequest(`${API_BASE_URL}/stats/overview`);
};


