// 기술 섹션: 분야별 기술과 적용 사례(어느 프로젝트에서 무엇을 했는지).

export const skillGroups = [
  {
    area: '백엔드',
    items: ['C#', '.NET 10', 'ASP.NET Core Minimal API', 'Java', 'Spring Boot', 'JdbcTemplate', 'Npgsql(SQL 직접 작성)', 'JWT 검증', 'Rate Limiting'],
    usage: '잼박스 API 서버(기능 16개·엔드포인트 65개, 토큰 기반 접근 제어, 외부 API 캐시 및 호출 제한), WatchMan 관리자·공지사항·문의 API(Spring Boot·JdbcTemplate)',
  },
  {
    area: '프론트엔드',
    items: ['JavaScript', 'React', 'TypeScript', 'Blazor(Interactive Server)', 'Razor 컴포넌트', 'HTML · CSS'],
    usage: '잼박스 반응형 웹 화면 전체와 네이버 지도 연동(마커 클러스터링·위치 측정), WatchMan 관리자·공지사항 화면과 공통 헤더, CarScope 웹 서비스 전체(React), 본 포트폴리오 사이트(React·TypeScript)',
  },
  {
    area: '데이터베이스',
    items: ['PostgreSQL', 'MySQL', 'Firestore', 'Amazon RDS', '스키마 설계', '제약 조건·인덱스'],
    usage: '잼박스 테이블 14개 설계·스키마 자동 적용·Supabase에서 RDS로 이전, WatchMan 서버 시작 시 테이블 자동 생성(schema.sql), CarScope Firestore 데이터 구성',
  },
  {
    area: '인프라',
    items: ['AWS EC2 · S3 · Bedrock', 'Nginx', "Let's Encrypt", 'systemd', 'Bash'],
    usage: '잼박스 EC2 단일 인스턴스에 웹·API 배포, HTTPS 리버스 프록시, 단일 명령 배포 스크립트(deploy.sh)',
  },
  {
    area: '외부 연동',
    items: ['Supabase Auth', 'Firebase Authentication', 'OAuth(구글 · 카카오)', '카카오 로컬 API', '한국관광공사 TourAPI', '네이버 지도 v3'],
    usage: '잼박스 SNS 로그인 및 가입 대기 처리·실제 장소 검색·전국 축제 정보 조회, CarScope Firebase 회원 인증',
  },
  {
    area: '협업',
    items: ['Git', 'GitHub(PR · 태그 · 릴리스)', 'Markdown 문서'],
    usage: 'CarScope 팀장으로서 개발 총괄, 잼박스 조장으로서 브랜치 전략과 커밋 규칙을 수립하고 PR 33건 병합',
  },
]
