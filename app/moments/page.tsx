import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'moments',title:'Moments',eyebrow:'COMMUNITY FEED',intro:'Share a moment with the community and react to posts in real time.',action:'Create moment',placeholder:'Give your moment a title'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
