import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'super-admin-panel',title:'Super Admin Panel',eyebrow:'RESTRICTED · SUPER ADMIN',intro:'Super-admin audit workspace. Access requires a trusted superAdmin or owner Firebase claim.',action:'Create admin audit note',placeholder:'Administrative action note',restricted:'superAdmin'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
