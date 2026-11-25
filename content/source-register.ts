import {conditionSources} from './conditions';
import {guideSources} from './guides';
import {diagramSources,childSources} from './extra-sources';
import {visualStorySources} from './condition-stories';
import {flowSourceRecords} from './flow-source-records';
import {indexSources} from './source-index';

export const {byId:sourcesById,records:sourceRecords}=indexSources([
 ...conditionSources,...guideSources,...diagramSources,...childSources,...visualStorySources,...flowSourceRecords,
]);
