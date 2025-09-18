// API 설정 파일
const API_CONFIG = {
  // 개발 환경에서는 로컬 서버 사용, 프로덕션에서는 Heroku 사용
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://jeon-backend-faa6bf680d31.herokuapp.com',
  ENDPOINTS: {
    TODOS: '/api/todos',
    STATS: '/api/todos/stats/overview'
  }
};

export default API_CONFIG;
