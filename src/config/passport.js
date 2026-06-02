import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import User from '../models/userModel.js';


passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: process.env.GOOGLE_CALLBACK_URL,
            passReqToCallback: false
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                const email = profile.emails?.[0]?.value;
                if (!email) {
                    return done(null, false, { message: 'Google account has no email address.' });
                }

                let user = await User.findOne({ email });
                if (!user) {
                    user = await User.create({
                        name: profile.displayName,
                        email,
                        provider: 'google',
                        googleId: profile.id
                    });
                } else if (!user.googleId) {
                    user.googleId = profile.id;
                    user.provider = 'google';
                    await user.save();
                }

                done(null, user);
            } catch (error) {
                done(error, null);
            }
        }
    )
);