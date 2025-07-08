export const auth_config = {
   pages: { signIn: "/login" },
   providers: [],
   session: {
      strategy: "jwt"
   },
   //  trustHost: true,
   callbacks: {
      async jwt({ token, user, trigger, session, account, profile }) {
         if (user) {
            token.id = user.id;
            token.role = user.role;
            token.email = user.email;
            token.name = user.name;
            token.isVerified = user.isVerified;
            token.picture = user.picture;
         }

         return token;
      },

      async session({ session, token, user, trigger, newSession }) {
         session.user.id = token.id;
         session.user.role = token.role;
         session.user.email = token.email;
         session.user.name = token.name;
         session.user.isVerified = token.isVerified;
         session.user.picture = token.picture;

         console.log(`returning session: ${JSON.stringify(session)}`);

         return session;
      }
   }
};
