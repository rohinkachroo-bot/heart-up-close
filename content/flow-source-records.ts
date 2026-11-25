import {allFlowDefinitions} from './flow-maps';
import type {Article,Source} from './schema';

const byCondition=new Map(allFlowDefinitions.map(flow=>[flow.id,flow.sources.map((source,i):Source=>({
 ...source,id:`flow-${flow.id}-${i+1}`,topics:[flow.id],accessed:'2026-10-26',
}))]));
export const flowSourceRecords=[...byCondition.values()].flat();
export const flowSourceIds=(conditionId:string)=>byCondition.get(conditionId)?.map(source=>source.id)??[];

export const guideReferenceIds=(article:Article)=>[...article.sourceIds,...flowSourceIds(article.id)];
