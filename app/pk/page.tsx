import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'pk',title:'Room PK battles',eyebrow:'AUDIO ROOM COMPETITION',intro:'Post a battle challenge, invite a rival, and record a result for the room.',action:'Create PK challenge',placeholder:'Challenge title or rival UID'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
