import type { CaseStudy } from './types';
// 사례를 추가할 때 아래 객체를 복사하고 id를 바꾸세요. 실제 내용이 준비되면 visible:true로 변경하세요.
export const caseStudies: CaseStudy[] = [{
  id:'first-case',projectSlug:'operation-1',title:'기획 사례 제목',visible:false,
  steps:['문제 상황','문제 원인 분석','기획 목표','해결 방안 및 기획 의도','적용 과정','개선 전후 비교','결과 및 회고'].map(title=>({title,text:''})),
  // media: {type:'image',src:'images/case/process.webp',alt:'기획 과정'},
  // before: {type:'image',src:'images/case/before.webp',alt:'개선 전'},
  // after: {type:'image',src:'images/case/after.webp',alt:'개선 후'},
}];
