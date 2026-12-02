import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'frames',title:'Frames & decorations',eyebrow:'PERSONALIZE YOUR PROFILE',intro:'Publish frame and decoration items for the community catalog. Equip/expiry purchase flows require a verified store ledger.',action:'Add frame listing',placeholder:'Frame name and duration'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
