// 여러 데이터 파일이 함께 쓰는 타입.

export type Shot = { src: string; alt: string; width: number; height: number }

// 기능 흐름의 한 단계(화면·공용 규칙·API·데이터)와 그 묶음.
export type TraceStop = { layer: string; tech: string; text: string; file: string }

export type TraceFeature = { id: string; title: string; summary: string; shot: Shot; stops: TraceStop[] }

export type Screen = { id: string; title: string; summary: string; shots: Shot[]; points: string[] }

export type Diagram = { id: string; title: string; shot: Shot; text: string }

export type Trouble = { title: string; problem: string; cause: string; solution: string }

// 프로젝트 개요: 프로젝트 목록과 각 프로젝트 섹션 머리말이 함께 쓴다. team·numbers는 자료가 있는 프로젝트만 채운다.
export type ProjectOverview = {
  id: string
  name: string
  period: string
  role: string
  stack: string[]
  intro: string
  facts: { term: string; value: string }[]
  summary: string[]
  team?: { name: string; part: string; me: boolean }[]
  numbers?: { value: string; label: string; note: string }[]
  // 본인이 직접 구현한 작업(저장소 커밋으로 확인한 것만). 수치가 없는 프로젝트는 오른쪽 열에 표시한다.
  work?: { title: string; text: string }[]
  repo?: string
}
