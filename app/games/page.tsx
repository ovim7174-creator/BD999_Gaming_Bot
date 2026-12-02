import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'games',title:'Games',eyebrow:'PLAY TOGETHER',intro:'Create and join game sessions with a room or player group.',action:'Create game session',placeholder:'Game title or session name'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
