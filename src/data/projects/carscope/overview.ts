// CarScope 개요. 저장소(2024136034-hakcheol/car-scope)의 코드·커밋 기록으로 확인한 내용이다(2026-12-08 기준).
import type { ProjectOverview } from '@/data/types'

export const carscope: ProjectOverview = {
  id: 'carscope',
  name: 'CarScope',
  period: '2025년 2학기',
  role: '팀장 · 개발 총괄',
  stack: ['JavaScript', 'React', 'Firebase', 'Firestore', 'Chart.js'],
  intro: '자동차 뉴스·리뷰, 제휴 주차장 예약, 긴급출동 요청을 한곳에서 제공하는 자동차 생활 편의 웹 서비스입니다.',
  facts: [
    { term: '기간', value: '2025년 2학기' },
    { term: '팀', value: '팀 프로젝트, 팀장' },
    { term: '담당 업무', value: '개발 총괄' },
    { term: '기술', value: 'React · Firebase' },
  ],
  summary: [
    '자동차 뉴스와 리뷰를 읽고 작성하며, 제휴 주차장을 검색해 예약하고, 차량 고장 시 긴급출동(배터리 방전·타이어 펑크·견인 등)을 요청할 수 있습니다. 관리자는 회원·문의·쿠폰·긴급출동 접수·메인 배너를 한 화면에서 관리합니다.',
    'React와 Firebase(Authentication·Firestore)로 별도 서버 없이 구현했습니다. 팀장으로서 개발 전반을 총괄했으며, 2025년 10월부터 12월까지 저장소에 480개의 커밋을 남겼습니다.',
  ],
  work: [
    {
      title: '뉴스 · 리뷰 게시판',
      text: 'Quill 에디터로 글 작성·수정을 구현하고, 이미지는 업로드 전에 브라우저에서 압축하며 5MB를 넘으면 즉시 안내합니다. 조회수 자동 증가와 목록·상세 간 좋아요 동기화를 적용했습니다.',
    },
    { title: '주차장 예약', text: 'Firestore 기반으로 주차장 등록(관리자)·검색·예약을 구현하고, 마이페이지에서 예약 내역 확인과 취소를 지원합니다.' },
    { title: '긴급출동 요청', text: '고장 유형·위치·차량 번호로 요청을 접수하고, 관리자 화면에서 접수 내역을 확인·관리합니다.' },
    {
      title: '관리자 대시보드',
      text: '회원 정보 수정, 문의 답변, 쿠폰 코드 발급과 사용 한도 관리, 홈 슬라이더와 연동되는 배너 관리, Firebase 연결 상태와 응답 시간 차트를 구현했습니다.',
    },
    { title: '통합 검색 · 로그인 상태', text: '헤더 검색으로 뉴스와 주차장을 함께 조회하고, 인증 상태 확인 전 화면이 깜빡이던 문제를 AuthContext의 로딩 상태로 해결했습니다.' },
  ],
  repo: 'https://github.com/2024136034-hakcheol/car-scope',
}
