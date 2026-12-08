// 첫 화면(Hero): 나를 소개하는 한 줄·소개 글·제품 화면. 이름·학력·연락처는 profile.ts에 있다.
import type { Shot } from './types'
import webHome from '../assets/screens/web-home.jpg'
import mobileHome from '../assets/screens/mobile-home.jpg'

export const hero = {
  tagline: '화면부터 서버, 배포까지 하나의 기능을 끝까지 책임집니다.',
  lead:
    '3인 팀의 조장으로 위치 기반 오락·레저 서비스 잼박스를 개발했습니다. 웹 화면, REST API, PostgreSQL 설계, AWS 배포를 담당했으며 현재도 직접 운영하고 있습니다.',
  shots: {
    web: { src: webHome, alt: '잼박스 웹 홈 화면. 검색창, 놀거리 종류 아이콘, 내 주변 놀거리, 이번 주말 축제가 보인다.', width: 1440, height: 2152 },
    mobile: { src: mobileHome, alt: '잼박스 안드로이드 앱 홈 화면', width: 390, height: 844 },
  } satisfies Record<string, Shot>,
}
