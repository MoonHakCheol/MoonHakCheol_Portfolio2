// 설계 섹션: 설계 그림, 설계 결정, 코드 발췌.
import type { Diagram } from '@/data/types'
import architecture from '@/assets/jambox/diagrams/architecture.jpg'
import erd from '@/assets/jambox/diagrams/erd.jpg'
import requestFlow from '@/assets/jambox/diagrams/request-flow.jpg'
import structure from '@/assets/jambox/diagrams/structure.jpg'

export const diagrams: Diagram[] = [
  {
    id: 'architecture',
    title: '시스템 아키텍처',
    shot: { src: architecture, alt: '잼박스 시스템 아키텍처 그림', width: 2400, height: 1551 },
    text: 'EC2 한 대에서 Nginx가 HTTPS를 종료하고, / 요청은 웹(Kestrel :5080)으로, /api 요청은 API(Kestrel :5199)로 전달합니다. DB·S3·외부 API에 접근하는 코드와 비밀 키는 API 서버에만 둡니다.',
  },
  {
    id: 'flow',
    title: '요청 처리 흐름',
    shot: { src: requestFlow, alt: '일지 쓰기 요청 처리 흐름 그림', width: 2400, height: 1665 },
    text: '일지 작성 요청이 토큰 검증, 입력 검증, 파일 검증, S3 업로드, RDS 저장 순서로 처리되는 과정입니다.',
  },
  {
    id: 'erd',
    title: 'ERD',
    shot: { src: erd, alt: '잼박스 데이터베이스 ERD', width: 2400, height: 1520 },
    text: '회원 정보는 Supabase Auth에서 관리하고, 앱 데이터는 회원 ID로만 참조합니다. 그림은 AWS 이전 시점(v0.9)의 핵심 테이블 9개이며, 이후 취향·리뷰·커뮤니티·신고 테이블이 추가되어 현재 14개입니다.',
  },
  {
    id: 'structure',
    title: '프로젝트 구조',
    shot: { src: structure, alt: '모노레포 프로젝트 구조 그림', width: 2400, height: 1245 },
    text: '모노레포를 구성하는 5개 프로젝트(Core, Shared, Web, App, Api)의 의존 관계입니다. 각 프로젝트 내부는 Features/<기능> 단위로 구성했습니다.',
  },
]

export const decisions = [
  {
    title: '레이어가 아닌 기능 단위의 폴더 구조',
    text: '초기에는 Endpoints·Services·Pages처럼 레이어별로 구성했으나, 기능이 늘어나면서 하나의 기능을 수정할 때 여러 폴더를 오가야 했습니다. Features/Polls처럼 기능별로 엔드포인트·서비스·화면을 한 폴더에 모아 변경 범위를 좁혔습니다.',
  },
  {
    title: '브라우저 대신 웹 서버에서 API 호출',
    text: 'Blazor Interactive Server 방식에서는 웹 서버가 API를 대신 호출합니다. 브라우저가 API에 직접 접근하지 않으므로 CORS 설정과 토큰 노출 범위가 줄어들며, 운영 환경에서는 Nginx가 /와 /api를 동일 출처로 제공합니다.',
  },
  {
    title: '저장소 구현을 인터페이스로 분리',
    text: '데이터 접근을 IJournalService 등 기능별 인터페이스로 추상화하고, 연결 문자열 유무에 따라 PostgreSQL 또는 Supabase 구현을 DI로 주입합니다. 그 결과 Supabase에서 Amazon RDS로 이전할 때 엔드포인트와 화면 코드를 수정하지 않았습니다.',
  },
]

export const snippets = [
  {
    title: '확장자 대신 파일 시그니처로 이미지 형식 검증',
    file: 'JamBox.Api/Common/UploadedImage.cs',
    note: '확장자와 Content-Type은 클라이언트에서 조작할 수 있으므로, 파일 앞부분의 바이트를 직접 읽어 JPEG·PNG·WEBP만 허용합니다.',
    code: `// JPEG(FF D8 FF)·PNG(89 50 4E 47)·WEBP(RIFF....WEBP)만 허용.
private static string? DetectType(byte[] b) =>
    b.Length >= 3 && b[0] == 0xFF && b[1] == 0xD8 && b[2] == 0xFF ? "image/jpeg"
    : b.Length >= 4 && b[0] == 0x89 && b[1] == 0x50
        && b[2] == 0x4E && b[3] == 0x47 ? "image/png"
    : b.Length >= 12 && b[0] == 'R' && b[1] == 'I' && b[2] == 'F' && b[3] == 'F'
        && b[8] == 'W' && b[9] == 'E' && b[10] == 'B' && b[11] == 'P' ? "image/webp"
    : null;`,
  },
  {
    title: '투표자 식별 값은 해시로만 저장',
    file: 'JamBox.Api/Features/Polls/PostgresPollService.cs',
    note: '브라우저 식별 값을 투표 ID와 결합해 해시하므로, DB가 유출되더라도 다른 투표의 기록과 연결할 수 없습니다. 기본 키 충돌은 upsert로 처리해 재투표 시 기존 표를 변경합니다.',
    code: `internal static string HashVoter(string pollId, string voterKey) =>
    Convert.ToHexString(SHA256.HashData(
        Encoding.UTF8.GetBytes($"{pollId.ToLowerInvariant()}:{voterKey.ToLowerInvariant()}")));

// (poll_id, voter_hash)가 기본 키: 같은 브라우저가 재투표하면 기존 표를 갱신한다.
insert into poll_votes (poll_id, voter_hash, option_id, date_choice)
values (@poll, @voter, @option, @date)
on conflict (poll_id, voter_hash) do update
    set option_id = excluded.option_id, date_choice = excluded.date_choice, voted_at = now();`,
  },
]
