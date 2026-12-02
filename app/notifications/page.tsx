'use client';
import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { useAuth } from '@/components/AuthProvider';
import { db, firebaseConfigured } from '@/lib/firebase';
export default function NotificationsPage() {
 const { user } = useAuth(); const [items,setItems]=useState<{id:string;title?:string;body?:string;read?:boolean}[]>([]); const [error,setError]=useState('');
 useEffect(()=>{if(!user||!firebaseConfigured)return;const {collection,query,where,orderBy,limit}=require('firebase/firestore') as typeof import('firebase/firestore');return onSnapshot(query(collection(db,'notifications'),where('recipientUid','==',user.uid),orderBy('createdAt','desc'),limit(50)),(s)=>setItems(s.docs.map(d=>({id:d.id,...d.data()} as {id:string;title?:string;body?:string;read?:boolean}))),e=>setError(e.message))},[user]);
 return <div className="wrap"><header className="pageHead"><label>LIVE UPDATES</label><h1>Notifications</h1><p>New notifications appear automatically.</p></header>{error&&<p className="notice">{error}</p>}<section className="panel">{items.length?items.map(n=><article className="leader" key={n.id}><span>{n.read?'♧':'●'}</span><b>{n.title||'BD077 update'}<small>{n.body||'You have a new notification.'}</small></b></article>):<p>No notifications yet.</p>}</section></div>
}
