import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      await dbConnect();
      const existingUser = await User.findOne({ email: user.email });
      
      if (!existingUser) {
        await User.create({
          email: user.email,
          name: user.name,
          image: profile?.picture || user.image,
          onboardingCompleted: false
        });
      } else if (profile?.picture && existingUser.image !== profile.picture) {
        existingUser.image = profile.picture;
        await existingUser.save();
      }
      
      return true;
    },
    async session({ session }) {
      await dbConnect();
      const dbUser = await User.findOne({ email: session.user.email });
      
      if (dbUser) {
        session.user.id = dbUser._id.toString();
        session.user.onboardingCompleted = dbUser.onboardingCompleted;
        session.user.rollNumber = dbUser.rollNumber;
        session.user.collegeName = dbUser.collegeName;
        session.user.image = dbUser.image;
      }
      
      return session;
    },
  },
  pages: {
    signIn: '/auth/signin',
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
