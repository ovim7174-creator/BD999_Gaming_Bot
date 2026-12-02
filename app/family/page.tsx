import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'family',title:'Family',eyebrow:'BD077 COMMUNITY · FAMILY',intro:'Create a crew, grow its points, and let members join the same live family space.',action:'Create family',placeholder:'Family name'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
