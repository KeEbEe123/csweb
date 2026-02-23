import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { NextResponse } from 'next/server';

export async function GET() {
  await dbConnect();
  
  const leaderboard = await User.find({ onboardingCompleted: true })
    .select('name rollNumber collegeName totalScore image')
    .sort({ totalScore: -1 })
    .limit(50);

  return NextResponse.json(leaderboard);
}
