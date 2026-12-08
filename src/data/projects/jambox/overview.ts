// 잼박스 개요. 숫자는 잼박스 저장소(git 기록·GitHub PR·릴리스)와 코드에서 확인한 실제 값이다(2026-12-08 기준).
import type { ProjectOverview } from '@/data/types'

export const jambox: ProjectOverview = {
  id: 'jambox',
  name: '잼박스',
  period: '2026년 2학기',
  role: '조장 · 웹 · API · DB · AWS',
  stack: ['C#', '.NET 10', 'Blazor', '.NET MAUI', 'PostgreSQL', 'AWS'],
  intro: '사용자 위치를 기준으로 주변 놀거리와 전국 축제를 추천하는 위치 기반 오락·레저 서비스입니다.',
  facts: [
    { term: '기간', value: '2026년 2학기 – 현재' },
    { term: '팀', value: '3명, 조장' },
    { term: '담당 업무', value: '웹 · API · DB · AWS' },
    { term: '상태', value: 'v0.16.0 운영 중' },
  ],
  summary: [
    '사용자 위치 주변의 PC방·방탈출·볼링장 등 실제 장소와 전국 축제 정보를 제공합니다. 조건에 맞는 코스를 추천하고, 링크 투표로 일행과 방문지를 결정하며, 축제 현장에서는 GPS로 방문 도장을 적립하고, 방문한 장소는 사진 일지로 기록합니다.',
    '웹(Blazor)과 안드로이드 앱(.NET MAUI)을 하나의 저장소에서 함께 개발했습니다. 두 클라이언트가 API 호출 코드와 입력 검증 규칙을 공유하므로, 서버 규칙을 한 번 수정하면 웹과 앱에 동시에 반영됩니다.',
  ],
  team: [
    { name: '문학철', part: '조장. 웹 화면, 백엔드 API, DB 설계, AWS 배포 및 운영', me: true },
    { name: '김성진', part: '모바일 앱(.NET MAUI Blazor Hybrid)', me: false },
    { name: '황종현', part: '기획, QA', me: false },
  ],
  numbers: [
    { value: '170', label: '본인 커밋', note: '병합 커밋 제외, 팀 전체 210개 중 81%' },
    { value: '33', label: '병합한 Pull Request', note: '멤버별 브랜치에서 main으로 병합' },
    { value: '21', label: '버전 릴리스', note: 'v0.1.0부터 v0.16.0까지' },
    { value: '65', label: 'API 엔드포인트', note: '16개 기능 단위로 구성' },
    { value: '14', label: 'DB 테이블', note: 'PostgreSQL, 서버 시작 시 스키마 자동 적용' },
  ],
}
