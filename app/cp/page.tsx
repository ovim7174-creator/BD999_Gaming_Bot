import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'cp',title:'CP relationships',eyebrow:'CONNECTIONS',intro:'Share a relationship request or celebrate a connection with the community.',action:'Send CP request',placeholder:'Player UID or invitation title'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
