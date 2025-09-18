# 📝 할일 관리 앱 (Todo Management App)

React와 Vite를 사용하여 개발된 현대적인 할일 관리 웹 애플리케이션입니다. MongoDB Atlas와 Heroku를 활용한 풀스택 애플리케이션으로, 효율적인 할일 관리를 위한 다양한 기능을 제공합니다.

## 🚀 주요 기능

### ✨ 핵심 기능
- **할일 CRUD**: 할일 추가, 조회, 수정, 삭제
- **완료 상태 관리**: 체크박스를 통한 완료/미완료 토글
- **우선순위 설정**: 높음, 보통, 낮음 우선순위 분류
- **마감일 관리**: 날짜 설정 및 마감 임박 알림
- **태그 시스템**: 카테고리별 할일 분류

### 🔍 고급 기능
- **실시간 검색**: 제목, 태그 기반 검색
- **다중 필터링**: 완료 상태, 우선순위, 마감일 필터
- **정렬 옵션**: 생성일, 마감일, 우선순위, 제목별 정렬
- **페이지네이션**: 대량 데이터 효율적 처리
- **통계 대시보드**: 완료율, 우선순위별 분포 등

### 📱 사용자 경험
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 최적화
- **직관적 UI**: 모던하고 깔끔한 인터페이스
- **실시간 업데이트**: 즉시 반영되는 상태 변경
- **라우팅**: 페이지별 네비게이션

## 🛠️ 기술 스택

### Frontend
- **React 19** - 최신 React 기능 활용
- **Vite** - 빠른 개발 서버 및 빌드 도구
- **React Router DOM** - 클라이언트 사이드 라우팅
- **CSS3** - 모던 스타일링 및 반응형 디자인

### Backend
- **Node.js** - 서버 런타임
- **Express.js** - 웹 프레임워크
- **MongoDB Atlas** - 클라우드 데이터베이스
- **Heroku** - 클라우드 배포 플랫폼

## 📁 프로젝트 구조

```
todo-react/
├── public/                     # 정적 파일
├── src/
│   ├── api/                    # API 연동
│   │   └── todoApi.js         # 할일 API 함수들
│   ├── components/             # 재사용 가능한 컴포넌트
│   │   ├── AddTodo.jsx        # 할일 추가 폼
│   │   ├── Layout.jsx         # 레이아웃 컴포넌트
│   │   ├── TodoItem.jsx       # 개별 할일 아이템
│   │   └── TodoList.jsx       # 할일 목록
│   ├── config/                # 설정 파일
│   │   └── api.js            # API 설정
│   ├── pages/                 # 페이지 컴포넌트
│   │   ├── AddTodoPage.jsx   # 할일 추가 페이지
│   │   └── Home.jsx          # 홈 대시보드
│   ├── App.jsx               # 메인 앱 컴포넌트
│   ├── App.css               # 메인 스타일
│   ├── index.css             # 글로벌 스타일
│   └── main.jsx              # 앱 진입점
├── index.html                # HTML 템플릿
├── package.json              # 프로젝트 설정
├── vite.config.js           # Vite 설정
└── README.md                # 프로젝트 문서
```

## 🚀 시작하기

### 필수 요구사항
- Node.js (v16 이상)
- npm 또는 yarn
- Git

### 설치 및 실행

1. **저장소 클론**
   ```bash
   git clone https://github.com/JeonMyeonghui/flontend.git
   cd flontend
   ```

2. **의존성 설치**
   ```bash
   npm install
   ```

3. **환경변수 설정** (선택사항)
   ```bash
   # .env 파일 생성
   echo "VITE_API_BASE_URL=https://jeon-backend-faa6bf680d31.herokuapp.com" > .env
   ```

4. **개발 서버 실행**
   ```bash
   npm run dev
   ```

5. **브라우저에서 접속**
   ```
   http://localhost:5173
   ```

### 빌드 및 배포

```bash
# 프로덕션 빌드
npm run build

# 빌드 미리보기
npm run preview
```

## 🔗 API 연동

### 백엔드 서버
- **URL**: https://jeon-backend-faa6bf680d31.herokuapp.com
- **데이터베이스**: MongoDB Atlas
- **환경**: Production

### 주요 API 엔드포인트

| 메서드 | 엔드포인트 | 설명 |
|--------|------------|------|
| GET | `/api/todos` | 할일 목록 조회 (페이지네이션, 필터링) |
| POST | `/api/todos` | 새 할일 생성 |
| GET | `/api/todos/:id` | 특정 할일 조회 |
| PUT | `/api/todos/:id` | 할일 수정 |
| DELETE | `/api/todos/:id` | 할일 삭제 |
| PATCH | `/api/todos/:id/toggle` | 완료 상태 토글 |
| DELETE | `/api/todos` | 모든 할일 삭제 |
| GET | `/api/todos/stats/overview` | 통계 정보 조회 |

### API 요청 예시

```javascript
// 할일 목록 조회 (필터링 포함)
GET /api/todos?page=1&limit=10&completed=false&priority=high&search=프로젝트

// 새 할일 생성
POST /api/todos
{
  "title": "프로젝트 완료",
  "description": "React 앱 개발 완료",
  "priority": "high",
  "dueDate": "2024-12-31",
  "tags": ["프로젝트", "React"]
}
```

## 🎨 UI/UX 특징

### 디자인 시스템
- **색상 팔레트**: 그라데이션과 모던한 색상 조합
- **타이포그래피**: 시스템 폰트를 활용한 가독성 최적화
- **간격**: 일관된 여백과 패딩 시스템
- **그림자**: 깊이감을 주는 박스 섀도우

### 반응형 브레이크포인트
- **모바일**: 768px 이하
- **태블릿**: 768px - 1024px
- **데스크톱**: 1024px 이상

### 접근성
- 키보드 네비게이션 지원
- 시맨틱 HTML 구조
- 적절한 색상 대비
- 스크린 리더 호환성

## 📊 기능 상세

### 할일 관리
- **인라인 편집**: 할일 아이템을 클릭하여 바로 수정
- **일괄 작업**: 여러 할일 선택 및 일괄 삭제
- **상태 표시**: 완료된 할일 시각적 구분
- **마감일 알림**: 지연된 할일 경고 표시

### 검색 및 필터
- **실시간 검색**: 타이핑과 동시에 결과 표시
- **다중 필터**: 여러 조건 동시 적용 가능
- **필터 초기화**: 원클릭으로 모든 필터 해제
- **정렬 옵션**: 다양한 기준으로 정렬

### 통계 대시보드
- **완료율**: 전체 할일 대비 완료 비율
- **우선순위 분포**: 높음/보통/낮음 할일 개수
- **지연 현황**: 마감일을 지난 할일 수
- **실시간 업데이트**: 할일 변경 시 즉시 반영

## 🔧 개발 정보

### 스크립트 명령어
```bash
npm run dev      # 개발 서버 실행
npm run build    # 프로덕션 빌드
npm run preview  # 빌드 미리보기
```

### 환경변수
```env
VITE_API_BASE_URL=https://jeon-backend-faa6bf680d31.herokuapp.com
```

### 의존성
```json
{
  "dependencies": {
    "react": "^19.1.1",
    "react-dom": "^19.1.1",
    "react-router-dom": "^7.9.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^5.0.0",
    "vite": "^7.1.2"
  }
}
```

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 👨‍💻 개발자

**전명희 (Jeon Myeonghui)**
- GitHub: [@JeonMyeonghui](https://github.com/JeonMyeonghui)
- 프로젝트 링크: [https://github.com/JeonMyeonghui/flontend](https://github.com/JeonMyeonghui/flontend)

## 📞 문의

프로젝트에 대한 문의사항이나 버그 리포트는 GitHub Issues를 통해 제출해 주세요.

---

⭐ 이 프로젝트가 도움이 되었다면 Star를 눌러주세요!
