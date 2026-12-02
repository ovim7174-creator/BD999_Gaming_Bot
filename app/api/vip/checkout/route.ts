import { NextResponse } from 'next/server';
export async function GET(){return NextResponse.json({error:'VIP checkout is unavailable until a payment provider is configured.'},{status:503})}
