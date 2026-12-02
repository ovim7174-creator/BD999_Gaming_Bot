import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'rocket-system',title:'Rocket System',eyebrow:'ROOM-WIDE CELEBRATIONS',intro:'Launch a rocket event to the live feed and trigger an animated celebration preview.',action:'Launch rocket',placeholder:'Rocket level or celebration title',animation:true};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
