// 화면 섹션: 그 밖의 주요 화면과 설명.
import type { Screen } from '@/data/types'
import webHome from '@/assets/jambox/screens/web-home.jpg'
import webRecommend from '@/assets/jambox/screens/web-recommend.jpg'
import webPick from '@/assets/jambox/screens/web-pick.jpg'
import webFestivalMap from '@/assets/jambox/screens/web-festival-map.jpg'
import mobileHome from '@/assets/jambox/screens/mobile-home.jpg'
import mobilePick from '@/assets/jambox/screens/mobile-pick.jpg'
import mobilePoll from '@/assets/jambox/screens/mobile-poll.jpg'

export const screens: Screen[] = [
  {
    id: 'recommend',
    title: '장소 추천',
    summary: '반경 2km 실제 장소 검색과 지도 연동',
    shots: [{ src: webRecommend, alt: '장소 추천 화면. 왼쪽 목록과 지도 위 번호 마커가 짝지어져 있다.', width: 1440, height: 900 }],
    points: [
      '카카오 로컬 API로 장소를 검색하고, 네이버 지도에 목록과 같은 번호의 마커를 표시합니다.',
      '화면에서 겹치는 마커는 하나로 묶어 "+N"으로 표시하고, 선택하면 해당 영역으로 확대합니다.',
      '최대 5개 종류를 동시에 검색해 거리순으로 병합합니다. 성인 전용 종류는 요청마다 서버에서 성인 인증 여부를 다시 검증합니다.',
    ],
  },
  {
    id: 'pick',
    title: '오늘 뭐하지?',
    summary: '인원·예산·시간 조건 기반 코스 추천',
    shots: [{ src: webPick, alt: '오늘 뭐하지 뽑기 결과. 코스 카드와 번호 지도가 보인다.', width: 1425, height: 1533 }],
    points: [
      '코스의 장소는 카카오 검색 결과에서만 선정하고, AI(Amazon Bedrock)는 코스 이름과 한 줄 설명만 생성합니다. 이를 통해 존재하지 않는 장소가 추천될 가능성을 차단했습니다.',
      '예상 비용은 업종 평균으로 산출하며, 추정값임을 화면에 명시합니다.',
      '추천된 코스를 그대로 투표 후보로 등록해 같이 정하기 기능으로 연결할 수 있습니다.',
    ],
  },
  {
    id: 'festival',
    title: '축제 지도',
    summary: '공공데이터(TourAPI) 기반 전국 축제 지도',
    shots: [{ src: webFestivalMap, alt: '축제 지도 화면. 목록 번호와 지도 마커 번호가 같다.', width: 1440, height: 900 }],
    points: [
      '관광공사 API는 기능별 일일 호출 한도가 1,000회이므로 목록 1시간·지역 1일·상세 6시간 단위로 서버 캐시를 적용하고, 자체 API는 IP당 분당 60회로 제한했습니다.',
      '관광공사가 제공하는 HTML은 그대로 렌더링하지 않고 서버에서 텍스트와 URL로 변환해 XSS 위험을 제거했습니다.',
      '사용자 위치에서 가까운 순으로 정렬하고, 목록 번호와 지도 마커 번호를 일치시켰습니다.',
    ],
  },
  {
    id: 'home',
    title: '홈',
    summary: '검색, 오늘의 추천, 내 주변 놀거리, 이번 주말 축제',
    shots: [{ src: webHome, alt: '잼박스 웹 홈 화면 전체', width: 1440, height: 2152 }],
    points: [
      '로그인한 사용자는 일지 별점과 좋아요·관심없음 기록으로 종류별 선호도를 계산해 오늘의 추천에 반영합니다.',
      '기준 위치는 지도에서 지정한 위치, GPS, 서울시청 순서로 결정합니다.',
      '주말 축제는 토·일요일에 열리는 행사를 조회해 실제 축제를 우선 표시합니다.',
    ],
  },
  {
    id: 'mobile',
    title: '모바일 앱',
    summary: '동일한 API와 규칙을 사용하는 안드로이드 앱',
    shots: [
      { src: mobileHome, alt: '안드로이드 앱 홈 화면', width: 390, height: 844 },
      { src: mobilePick, alt: '안드로이드 앱 오늘 뭐하지 화면', width: 390, height: 844 },
      { src: mobilePoll, alt: '안드로이드 앱 투표 화면', width: 390, height: 844 },
    ],
    points: [
      '앱 화면은 팀원 김성진이 개발했으며, 본인은 앱이 공유하는 API 클라이언트·모델·규칙(JamBox.Shared·JamBox.Core)과 서버를 담당했습니다.',
      '릴리스 빌드는 운영 서버에 연결되도록 구성해 GitHub 릴리스에 APK·AAB로 배포합니다.',
      '앱 실행 시 새 버전이 있으면 이를 안내하고, 앱 안에서 새 APK를 내려받아 설치 화면을 실행합니다.',
    ],
  },
]
