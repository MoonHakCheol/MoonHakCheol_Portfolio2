// 이름·학력·연락처·외부 링크·상단 메뉴. 개인 정보를 바꿀 때는 이 파일만 고친다.

export const profile = {
  name: '문학철',
  nameEn: 'Moon HakCheol',
  role: '풀스택 개발자',
  school: '신구대학교',
  major: '컴퓨터소프트웨어과',
  grade: '3학년 (졸업 예정)',
  email: 'gkrcjf1019@naver.com',
  github: 'https://github.com/MoonHakCheol',
  mainProject: '잼박스(JamBox), 3인 팀 조장',
}

export const links = {
  repo: 'https://github.com/MoonHakCheol/Neuromin-Jambox',
  releases: 'https://github.com/MoonHakCheol/Neuromin-Jambox/releases',
  site: 'https://43-200-152-229.sslip.io',
}

// 주소에서 'https://'를 뗀 표시용 문자열(예: github.com/MoonHakCheol).
export const displayUrl = (url: string) => url.replace(/^https?:\/\//, '')

export const navItems = [
  { id: 'project', label: '프로젝트' },
  { id: 'trace', label: '기능 흐름' },
  { id: 'screens', label: '화면' },
  { id: 'design', label: '설계' },
  { id: 'troubles', label: '문제 해결' },
  { id: 'history', label: '기록' },
  { id: 'skills', label: '기술' },
  { id: 'contact', label: '연락처' },
]
