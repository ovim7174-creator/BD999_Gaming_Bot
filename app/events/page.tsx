import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'events',title:'Events',eyebrow:'WHAT’S HAPPENING',intro:'Publish community events, let members join and track participation.',action:'Create event',placeholder:'Event title and date'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
