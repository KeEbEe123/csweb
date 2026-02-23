import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { NextResponse } from 'next/server';

export async function POST(req) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { moduleId, moduleName, score, totalQuestions } = await req.json();

  await dbConnect();
  
  const user = await User.findOne({ email: session.user.email });
  
  user.quizHistory.push({
    moduleId,
    moduleName,
    score,
    totalQuestions,
    completedAt: new Date()
  });
  
  user.totalScore += score;
  await user.save();

  return NextResponse.json({ success: true, user });
}
