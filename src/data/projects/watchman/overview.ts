// WatchMan 개요. 저장소(andy051127/watchman-springboot)의 코드·문서·커밋 기록으로 확인한 내용이다(2026-12-08 기준).
// work에는 본인 커밋 중 최종 코드에 남아 있는 작업만 적는다(이후 팀원이 다시 구현하거나 되돌린 작업은 제외).
import type { ProjectOverview } from '@/data/types'

export const watchman: ProjectOverview = {
  id: 'watchman',
  name: 'WatchMan',
  period: '2026년 1학기',
  role: '프론트엔드 개발 · 백엔드 지원',
  stack: ['Java', 'Spring Boot', 'MySQL', 'JavaScript', 'MediaPipe'],
  intro: '카메라로 얼굴 방향을 감지해 공부 중 딴짓을 하면 경고하고, 학습 기록에 따라 업적으로 보상하는 학습 관리 웹 서비스입니다.',
  facts: [
    { term: '기간', value: '2026년 1학기' },
    { term: '팀', value: '3명' },
    { term: '담당 업무', value: '프론트엔드 · 백엔드 지원' },
    { term: '기술', value: 'Spring Boot · MySQL · JavaScript' },
  ],
  summary: [
    'MediaPipe 얼굴 랜드마크로 집중·딴짓 상태를 실시간으로 판정해 경고하고, 공부 기록을 통계와 30개의 업적으로 보상합니다. 플래너(할 일·D-Day·타임테이블), 스터디 그룹과 WebRTC 기반 그룹 스터디룸, 공지사항·문의·관리자 기능을 제공합니다.',
    'Spring Boot(JdbcTemplate)와 MySQL로 REST API 52개와 테이블 12개를 구성하고, 화면은 프레임워크 없이 HTML·CSS·JavaScript로 구현했습니다. 3인 팀에서 프론트엔드를 담당하며 관리자·공지사항·문의 기능의 백엔드 개발도 함께 맡았습니다.',
  ],
  work: [
    {
      title: '관리자 페이지',
      text: '회원 목록·권한 변경·삭제와 문의 답변 기능을 Controller·Service·Repository 계층으로 구현하고, 관리자 세션 자동 복원과 로그인 상태 유지(30일)를 추가했습니다.',
    },
    { title: '공지사항 · 문의하기', text: '관리자의 공지 작성·수정·삭제 API와 화면, 문의 접수와 답변 조회 기능을 구현했습니다.' },
    {
      title: 'DB 초기화 자동화',
      text: '서버 시작 시 schema.sql로 테이블을 자동 생성하도록 구성해, 팀원이 SQL을 직접 실행하지 않아도 개발 환경을 갖출 수 있게 했습니다.',
    },
    {
      title: '공통 헤더 · 접근 제어',
      text: '페이지마다 중복되던 네비게이션 코드를 공통 스크립트(nav.js)로 통합하고, 비로그인 상태로 보호 페이지에 접근하면 로그인 화면으로 이동하도록 처리했습니다.',
    },
    { title: '화면 개선', text: '메인·플래너·통계 화면 UI를 개선하고, 플래너 타임테이블을 수평 막대 형태로 재설계했으며, 스크롤 애니메이션을 추가했습니다.' },
  ],
  repo: 'https://github.com/andy051127/watchman-springboot',
}
