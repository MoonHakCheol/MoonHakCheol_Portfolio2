// 기능 흐름 섹션: 대표 기능 세 가지가 화면에서 DB까지 거치는 실제 경로. 파일·숫자는 잼박스 코드 그대로다.
import type { TraceFeature } from '@/data/types'
import webPoll from '@/assets/jambox/screens/web-poll.jpg'
import webStamps from '@/assets/jambox/screens/web-stamps.jpg'
import webJournalMap from '@/assets/jambox/screens/web-journal-map.jpg'

export const traceIntro =
  '하나의 기능을 맡으면 화면, 공용 규칙, API, 데이터 계층까지 직접 구현했습니다. 아래는 대표 기능 세 가지의 실제 처리 경로이며, 번호 순서는 요청 하나가 처리되는 순서입니다.'

export const traceFeatures: TraceFeature[] = [
  {
    id: 'journal',
    title: '놀이 일지 작성',
    summary: '방문한 장소를 별점·메모·사진 5장·지도 위치와 함께 기록합니다. 공개로 전환하면 해당 장소의 리뷰로 게시됩니다.',
    shot: { src: webJournalMap, alt: '놀이 일지 지도 보기. 위치를 남긴 일지가 번호 마커로 표시된다.', width: 1425, height: 880 },
    stops: [
      {
        layer: '화면',
        tech: 'Blazor 컴포넌트',
        text: '지도에서 위치를 지정하고 사진을 선택하면, 브라우저에서 사진을 1600px JPEG로 축소한 뒤 전송합니다. 원본 크기와 관계없이 업로드 용량을 줄일 수 있습니다.',
        file: 'JamBox.Web/Components/Features/Journal/JournalForm.razor',
      },
      {
        layer: '공용 규칙',
        tech: 'JamBox.Core',
        text: '별점 범위, 메모 500자, 사진 5장·5MB 등 입력 규칙을 하나의 클래스에 정의합니다. 화면에서 전송 전에 먼저 검증하고, 서버에서 같은 코드로 다시 검증합니다.',
        file: 'JamBox.Core/Models/Journal.cs · JournalRules',
      },
      {
        layer: 'API',
        tech: 'ASP.NET Core Minimal API',
        text: 'POST /api/journal. 회원 ID는 요청 본문이 아닌 검증된 토큰에서만 추출합니다. 사진은 파일 앞부분의 시그니처로 JPEG·PNG·WEBP 여부를 재확인하고, 쓰기 요청은 IP당 분당 20회로 제한합니다.',
        file: 'JamBox.Api/Features/Journal/JournalEndpoints.cs',
      },
      {
        layer: '데이터',
        tech: 'Amazon RDS · S3',
        text: '일지는 PostgreSQL journal_entries 테이블에, 사진은 비공개 S3 버킷에 저장합니다. 사진을 조회할 때마다 유효 시간이 1시간인 임시 주소(presigned URL)를 발급합니다.',
        file: 'JamBox.Api/Features/Journal/PostgresJournalService.cs',
      },
    ],
  },
  {
    id: 'poll',
    title: '같이 정하기 투표',
    summary: '방문 후보를 담아 투표 링크를 생성하면, 참여자는 로그인 없이 링크만으로 투표할 수 있습니다.',
    shot: { src: webPoll, alt: '같이 정하기 투표 화면. 지도 위 후보 번호와 후보별 득표 막대가 보인다.', width: 1425, height: 1169 },
    stops: [
      {
        layer: '화면',
        tech: 'Blazor 컴포넌트 · JavaScript',
        text: '장소 추천·축제·코스 뽑기 화면에서 후보를 2~6곳 선택합니다. 투표 참여자의 브라우저에는 무작위 식별 값을 생성해 localStorage에 저장합니다.',
        file: 'JamBox.Web/Components/Features/Polls/VotePage.razor · wwwroot/js/share.js',
      },
      {
        layer: '공용 규칙',
        tech: 'JamBox.Core',
        text: '후보 수, 날짜 후보 5개·60일 이내, 투표 기간 7일 등의 규칙을 한곳에 정의하고 웹·앱·서버가 공통으로 사용합니다.',
        file: 'JamBox.Core/Models/Poll.cs · PollRules',
      },
      {
        layer: 'API',
        tech: 'ASP.NET Core Minimal API',
        text: 'PUT /api/polls/{id}/vote는 로그인 없이 X-Voter-Key 헤더로 투표를 받습니다. 확정과 삭제는 토큰으로 생성자 본인임을 확인한 경우에만 허용합니다. 투표 ID에는 추측하기 어려운 GUID를 사용합니다.',
        file: 'JamBox.Api/Features/Polls/PollEndpoints.cs',
      },
      {
        layer: '데이터',
        tech: 'PostgreSQL',
        text: '브라우저 식별 값은 원문으로 저장하지 않고 투표 ID와 함께 SHA-256으로 해시합니다. (poll_id, voter_hash)를 기본 키로 지정하고 upsert로 처리해, 같은 브라우저가 재투표하면 기존 표가 변경됩니다.',
        file: 'polls · poll_options · poll_votes',
      },
    ],
  },
  {
    id: 'stamp',
    title: '축제 도장 적립',
    summary: '축제 기간 중 축제 장소 반경 1km 이내에서만 도장을 적립할 수 있으며, 지역별 도장판과 배지로 수집 현황을 제공합니다.',
    shot: { src: webStamps, alt: '축제 도장판 화면. 배지 진행 상황과 시·도별 도장 수가 보인다.', width: 1425, height: 836 },
    stops: [
      {
        layer: '화면',
        tech: 'Blazor 컴포넌트 · Geolocation',
        text: '축제 상세 화면에서 도장 찍기를 선택하면 휴대폰 GPS로 현재 위치와 오차 범위를 함께 측정해 전송합니다.',
        file: 'JamBox.Web/Components/Features/Festivals/FestivalDetailPage.razor',
      },
      {
        layer: '공용 규칙',
        tech: 'JamBox.Core',
        text: '허용 거리 1km와 허용 오차 1km를 상수로 정의했습니다. Wi-Fi·IP 기반으로 추정된 부정확한 위치는 이 단계에서 차단됩니다.',
        file: 'JamBox.Core/Models/Stamp.cs · StampRules',
      },
      {
        layer: 'API',
        tech: 'ASP.NET Core · TourAPI',
        text: 'POST /api/stamps/{festivalId}. 클라이언트가 보낸 값을 신뢰하지 않고, 한국관광공사 API에서 축제 기간과 좌표를 다시 조회해 당일 날짜와 실제 거리를 서버에서 계산합니다. 상세 정보는 6시간 동안 캐시해 일일 호출 한도를 준수합니다.',
        file: 'JamBox.Api/Features/Stamps/StampEndpoints.cs',
      },
      {
        layer: '데이터',
        tech: 'PostgreSQL',
        text: 'festival_stamps의 기본 키를 (user_id, festival_id)로 지정해 같은 축제의 중복 적립을 DB 제약 조건으로 차단하고, API는 409 Conflict로 응답합니다. 지역 코드로 시·도별 도장 수를 집계해 배지를 산정합니다.',
        file: 'festival_stamps',
      },
    ],
  },
]
