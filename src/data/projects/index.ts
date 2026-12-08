// 세 프로젝트 목록(최신순). 프로젝트 목록 섹션과 각 프로젝트 섹션이 이 순서를 따른다.
import { jambox } from './jambox/overview'
import { watchman } from './watchman/overview'
import { carscope } from './carscope/overview'

export { jambox, watchman, carscope }
export const projects = [jambox, watchman, carscope]
