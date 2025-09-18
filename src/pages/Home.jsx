import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getStats } from '../api/todoApi';

const Home = () => {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getStats();
        setStats(response.data);
      } catch (error) {
        console.error('통계 로드 오류:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="loading">통계를 불러오는 중...</div>;
  }

  return (
    <div className="home">
      <div className="hero">
        <h1>할일 관리 시스템</h1>
        <p>효율적으로 할일을 관리하고 생산성을 높여보세요</p>
        <div className="hero-actions">
          <Link to="/todos" className="btn btn-primary">할일 관리하기</Link>
          <Link to="/add" className="btn btn-secondary">새 할일 추가</Link>
        </div>
      </div>

      <div className="stats-overview">
        <h2>현재 상태</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{stats.total || 0}</div>
            <div className="stat-label">전체 할일</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.completed || 0}</div>
            <div className="stat-label">완료된 할일</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.pending || 0}</div>
            <div className="stat-label">미완료 할일</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.completionRate || 0}%</div>
            <div className="stat-label">완료율</div>
          </div>
        </div>

        <div className="priority-stats">
          <h3>우선순위별 할일</h3>
          <div className="priority-grid">
            <div className="priority-item high">
              <span className="priority-label">높음</span>
              <span className="priority-count">{stats.highPriority || 0}</span>
            </div>
            <div className="priority-item medium">
              <span className="priority-label">보통</span>
              <span className="priority-count">{stats.mediumPriority || 0}</span>
            </div>
            <div className="priority-item low">
              <span className="priority-label">낮음</span>
              <span className="priority-count">{stats.lowPriority || 0}</span>
            </div>
          </div>
        </div>

        {stats.overdue > 0 && (
          <div className="overdue-warning">
            <h3>⚠️ 지연된 할일</h3>
            <p>{stats.overdue}개의 할일이 마감일을 지났습니다.</p>
            <Link to="/todos?dueSoon=true" className="btn btn-warning">
              지연된 할일 확인하기
            </Link>
          </div>
        )}
      </div>

      <div className="features">
        <h2>주요 기능</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>📝 할일 관리</h3>
            <p>할일을 추가, 수정, 삭제하고 완료 상태를 관리할 수 있습니다.</p>
          </div>
          <div className="feature-card">
            <h3>🏷️ 태그 시스템</h3>
            <p>할일에 태그를 추가하여 카테고리별로 정리할 수 있습니다.</p>
          </div>
          <div className="feature-card">
            <h3>⚡ 우선순위</h3>
            <p>높음, 보통, 낮음 우선순위로 할일을 분류할 수 있습니다.</p>
          </div>
          <div className="feature-card">
            <h3>📅 마감일</h3>
            <p>할일의 마감일을 설정하고 임박한 할일을 확인할 수 있습니다.</p>
          </div>
          <div className="feature-card">
            <h3>🔍 검색 & 필터</h3>
            <p>제목, 태그로 검색하고 상태, 우선순위로 필터링할 수 있습니다.</p>
          </div>
          <div className="feature-card">
            <h3>📊 통계</h3>
            <p>완료율, 우선순위별 분포 등 상세한 통계를 확인할 수 있습니다.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;


