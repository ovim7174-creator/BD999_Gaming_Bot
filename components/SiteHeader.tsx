import Link from 'next/link';
const nav=[['/','⌂','Home'],['/voice-room','◉','Voice rooms'],['/ranking','♛','Ranking'],['/wallet','◈','Wallet']];
export function SiteHeader(){return <header className="header"><Link className="brand" href="/"><i>B</i> BD<span>999</span></Link><nav>{nav.map(([href,icon,label])=><Link key={href} href={href}><span>{icon}</span>{label}</Link>)}</nav><div className="headerActions"><Link href="/login">Log in</Link><Link className="button gold small" href="/register">Join now ↗</Link></div></header>}
