import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'gifts',title:'Gifts',eyebrow:'SEND A CELEBRATION',intro:'Create gift activity entries and follow the live gift feed. Coin settlement must use trusted billing records.',action:'Share gift moment',placeholder:'Gift name or recipient UID'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
