import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { auth_config } from "./auth.config";
import dbConnect from "./config/db";
import User from "./models/User";

export const { handlers, signIn, signOut, auth } = NextAuth({
   ...auth_config,
   providers: [
      // Credentials({
      //    // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      //    // e.g. domain, username, password, 2FA token, etc.
      //    credentials: {
      //       email: {},
      //       password: {}
      //    },
      //    authorize: async (credentials) => {
      //       let user = null;

      //       // logic to salt and hash password
      //       const pwHash = saltAndHashPassword(credentials.password);

      //       // logic to verify if the user exists
      //       user = await getUserFromDb(credentials.email, pwHash);

      //       if (!user) {
      //          // No user found, so this is their first attempt to login
      //          // Optionally, this is also the place you could do a user registration
      //          throw new Error("Invalid credentials.");
      //       }

      //       // return user object with their profile data
      //       return user;
      //    }
      // })
      Credentials({
         credentials: {
            email: {},
            password: {}
         },
         authorize: async (credentials) => {
            try {
               await dbConnect();

               if (!credentials.email || !credentials.password) {
                  throw new Error("Please enter your email and password.");
               }

               console.log("Checking user in the database...");
               const user = await User.findOne({ email: credentials.email })
                  .select("+password name email role isVerified picture")
                  .lean();

               if (!user) {
                  throw new Error("No user found with this email.");
               }

               console.log("User from DB:", user);
               if (!user.password) {
                  throw new Error("Password not found for this user");
               }

               console.log("Comparing password...");
               const isValid = await bcrypt.compare(
                  credentials.password,
                  user.password
               );

               if (!isValid) {
                  throw new Error("Invalid credentials");
               }

               console.log("Login successful!", user);
               console.log("Login successful!", user._id.toString());

               return {
                  uid: user._id.toString(), // Changed
                  name: user.name,
                  email: user.email,
                  isVerified: user.isVerified,
                  picture: user.picture,
                  role: user.role
               };
            } catch (error) {
               throw new Error(
                  error.message || "Authentication failed. Please try again."
               );
            }
         }
      }),
      Google({
         clientId: process.env.GOOGLE_CLIENT_ID,
         clientSecret: process.env.GOOGLE_CLIENT_SECRET,
         authorization: {
            params: {
               prompt: "consent",
               access_type: "offline",
               response_type: "code"
            }
         },
         async profile(profile) {
            await dbConnect();

            let user = await User.findOne({ email: profile.email });

            if (!user) {
               user = await User.create({
                  name: `${profile.given_name} ${profile.family_name}`,
                  email: profile.email,
                  isVerified: profile.email_verified ?? true,
                  picture: profile.picture,
                  role: "editor"
               });
            }

            return {
               uid: user._id.toString(),
               name: user.name,
               email: user.email,
               isVerified: user.isVerified,
               picture: user.picture,
               role: user.role
            };
         }
      })
   ],
   session: {
      strategy: "jwt"
   },
   callbacks: {
      async jwt({ token, user, account }) {
         if (user) {
            token.sub = user.uid; // Changed
            token.uid = user.uid; // Changed
            token.role = user.role;
            token.email = user.email;
            token.name = user.name;
            token.isVerified = user.isVerified;
            token.picture = user.picture;

            console.log("updated token in auth.js:", token);
         }

         return token;
      },

      async session({ session, token }) {
         session.user.uid = token.uid; // Changed
         session.user.role = token.role;
         session.user.email = token.email;
         session.user.name = token.name;
         session.user.isVerified = token.isVerified;
         session.user.picture = token.picture;

         console.log(`returning session: ${JSON.stringify(session)}`);

         return session;
      }
   },
   secret: process.env.AUTH_SECRET
});
