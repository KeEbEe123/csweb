import mongoose from 'mongoose';

const QuizHistorySchema = new mongoose.Schema({
  moduleId: { type: Number, required: true },
  moduleName: { type: String, required: true },
  score: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  completedAt: { type: Date, default: Date.now }
});

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String },
  image: { type: String },
  rollNumber: { type: String },
  collegeName: { type: String },
  onboardingCompleted: { type: Boolean, default: false },
  quizHistory: [QuizHistorySchema],
  totalScore: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
