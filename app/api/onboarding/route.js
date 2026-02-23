import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { NextResponse } from 'next/server';

export async function POST(req) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { name, rollNumber, collegeName } = await req.json();

  await dbConnect();
  
  const user = await User.findOneAndUpdate(
    { email: session.user.email },
    { 
      name,
      rollNumber,
      collegeName,
      onboardingCompleted: true 
    },
    { new: true }
  );

  return NextResponse.json({ success: true, user });
}
