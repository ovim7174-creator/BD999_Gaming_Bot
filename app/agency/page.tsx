import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'agency',title:'Agency workspace',eyebrow:'PARTNER OPERATIONS',intro:'Agency-role accounts can submit applications and manage their shared agency listings.',action:'Submit agency application',placeholder:'Agency name'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
