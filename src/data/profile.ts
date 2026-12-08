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
  projects: '잼박스 · WatchMan · CarScope',
}

export const links = {
  repo: 'https://github.com/MoonHakCheol/Neuromin-Jambox',
  releases: 'https://github.com/MoonHakCheol/Neuromin-Jambox/releases',
  site: 'https://43-200-152-229.sslip.io',
}

// 주소에서 'https://'를 뗀 표시용 문자열(예: github.com/MoonHakCheol).
export const displayUrl = (url: string) => url.replace(/^https?:\/\//, '')

// 상단 메뉴. sections는 같은 메뉴 항목으로 묶이는 하위 섹션 id(지나는 동안 그 항목을 현재 위치로 표시).
export const navItems: { id: string; label: string; sections?: string[] }[] = [
  { id: 'projects', label: '프로젝트' },
  { id: 'jambox', label: '잼박스', sections: ['trace', 'screens', 'design', 'troubles', 'history'] },
  { id: 'watchman', label: 'WatchMan' },
  { id: 'carscope', label: 'CarScope' },
  { id: 'skills', label: '기술' },
  { id: 'contact', label: '연락처' },
]
