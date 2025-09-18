import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-brand">
          <Link to="/">📝 Todo App</Link>
        </div>
        <div className="nav-links">
          <Link 
            to="/" 
            className={isActive('/') ? 'active' : ''}
          >
            홈
          </Link>
          <Link 
            to="/todos" 
            className={isActive('/todos') ? 'active' : ''}
          >
            할일 목록
          </Link>
          <Link 
            to="/add" 
            className={isActive('/add') ? 'active' : ''}
          >
            할일 추가
          </Link>
        </div>
      </nav>
      
      <main className="main-content">
        {children}
      </main>
      
      <footer className="footer">
        <p>&copy; 2024 Todo App. 할일을 효율적으로 관리하세요.</p>
      </footer>
    </div>
  );
};

export default Layout;


