// Import the Google OAuth 2.0 strategy for Passport
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
// Import dotenv to load environment variables from a .env file
import dotenv from "dotenv";
// Import your MongoDB user model
import myModel from "../models/myModel.js";
// Import Passport for authentication
import passport from "passport";

// Load environment variables (like client ID, secret) into process.env
dotenv.config();

// Configure Passport to use the Google OAuth 2.0 strategy
passport.use(
  new GoogleStrategy(
    {
      // Client ID obtained from Google Cloud Console
      clientID: process.env.GOOGLE_CLIENT_ID,

      // Client Secret obtained from Google Cloud Console
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,

      // URL where Google will redirect after authentication
      callbackURL: "/auth/google/callback",
    },

    // This async callback runs after Google verifies the user successfully
    async (accessToken, refreshToken, profile, done) => {
      try {
        // Check if a user with this Google ID already exists in your database
        let user = await myModel.findOne({ googleId: profile.id });

        // If the user doesn’t exist, create a new user record using profile info
        if (!user) {
          user = await myModel.create({
            googleId: profile.id, // Unique Google user ID
            name: profile.displayName, // User’s full name from Google
            email: profile.emails[0].value, // Primary email
            avatar: profile.photos[0].value, // Profile picture URL
          });
        }

        // If successful, call done() with the user object
        // This tells Passport that authentication succeeded
        return done(null, user);
      } catch (err) {
        // If an error occurs, pass it to Passport
        return done(err, null);
      }
    }
  )
);
