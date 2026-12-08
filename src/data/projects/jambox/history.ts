// 개발 기록 섹션: 릴리스 이력, 협업 규칙, 남은 과제.

export const releases = [
  { date: '09.09', version: 'v0.1 – v0.2', text: '요구사항·설계 문서 작성, .NET 10 모노레포(Web·App·Api·Core·Shared) 구성' },
  { date: '09.17', version: 'v0.3', text: 'Supabase 연동, 기능 단위 구조로 재편, 네이버 지도 장소 추천' },
  { date: '09.29', version: 'v0.6', text: '이메일·구글·카카오 로그인, 아이디·비밀번호 찾기' },
  { date: '10.19', version: 'v0.7', text: '축제, 놀이 일지, AI 화면 팁, 인증 보안 점검' },
  { date: '11.09', version: 'v0.8', text: '오늘 뭐하지? 코스 뽑기, 같이 정하기 투표, 축제 도장판, 저장소 전환 구조' },
  { date: '11.16', version: 'v0.9', text: 'AWS 운영 배포(EC2·RDS·S3·Nginx·HTTPS), 운영 서버용 안드로이드 빌드' },
  { date: '11.17', version: 'v0.10', text: '내 도감·배지, 일지 별점 기반 오늘의 추천' },
  { date: '11.23', version: 'v0.11 – v0.12', text: '좋아요·관심없음 취향 학습, 장소 복수 종류 검색, 앱 내 업데이트' },
  { date: '11.30', version: 'v0.14 – v0.15', text: '운영 사이트 점검 결과를 반영한 UI/UX 개선, 리뷰·커뮤니티·신고 및 자동 숨김' },
  { date: '12.03', version: 'v0.16', text: '앱에 리뷰·커뮤니티·신고 반영(김성진), 앱 릴리스 빌드' },
]

export const collaboration = [
  { label: '브랜치', text: '멤버별 브랜치(dev/이름)에서 작업한 뒤 Pull Request로 병합하며, main 브랜치에는 직접 push하지 않습니다.' },
  { label: '커밋', text: 'feat·fix·docs 등 Conventional Commits 형식을 따르고, 변경 내용과 이유를 본문에 기록합니다.' },
  { label: '릴리스', text: '마일스톤마다 유의적 버전 태그를 지정하고 GitHub 릴리스에 APK·AAB를 첨부합니다.' },
  { label: '문서', text: '요구사항·아키텍처·DB·API 등 설계 문서 9종과 13주 분량의 주간 보고서를 코드 변경에 맞춰 갱신했습니다.' },
]

export const nextSteps = [
  { text: 'AWS 운영 배포 및 운영 서버와 연동한 안드로이드 앱 릴리스', done: true },
  { text: '일지 별점과 좋아요·관심없음 기반 개인화 추천', done: true },
  { text: 'GitHub Actions 기반 빌드·배포 자동화 및 핵심 API 테스트 코드 작성', done: false },
  { text: 'CloudWatch 지표와 알람을 활용한 서버·DB 장애 조기 감지', done: false },
]
