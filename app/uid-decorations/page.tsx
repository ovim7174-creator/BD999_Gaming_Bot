import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'uid-decorations',title:'UID decorations',eyebrow:'MAKE YOUR ID YOURS',intro:'Share UID styles and decoration listings with the community.',action:'Add UID style',placeholder:'Decoration name or style code'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
