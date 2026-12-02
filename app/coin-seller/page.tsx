import { ModuleWorkspace, type ModuleSpec } from '@/components/ModuleWorkspace';
const spec:ModuleSpec={key:'coin-seller',title:'Coin Seller workspace',eyebrow:'AUTHORIZED SELLER OPERATIONS',intro:'Authorized sellers can submit transaction reconciliation records. This is not a payment processor.',action:'Create reconciliation record',placeholder:'Order reference'};
export default function Page(){return <ModuleWorkspace spec={spec}/>}
