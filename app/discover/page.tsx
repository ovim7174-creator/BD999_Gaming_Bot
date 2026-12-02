import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'discover',title:'Discover',eyebrow:'FIND YOUR PEOPLE',intro:'Browse and follow community listings, rooms and players shared by BD077 members.',action:'Share listing',placeholder:'What should the community discover?'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
