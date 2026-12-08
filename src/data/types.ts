// 여러 데이터 파일이 함께 쓰는 타입.

export type Shot = { src: string; alt: string; width: number; height: number }

// 기능 흐름의 한 단계(화면·공용 규칙·API·데이터)와 그 묶음.
export type TraceStop = { layer: string; tech: string; text: string; file: string }

export type TraceFeature = { id: string; title: string; summary: string; shot: Shot; stops: TraceStop[] }

export type Screen = { id: string; title: string; summary: string; shots: Shot[]; points: string[] }

export type Diagram = { id: string; title: string; shot: Shot; text: string }

export type Trouble = { title: string; problem: string; cause: string; solution: string }
