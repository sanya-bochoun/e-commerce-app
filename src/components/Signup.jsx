import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import "./Signup.css";

const mapSignupError = (error) => {
     if (!error || !error.code) {
          return "Something went wrong. Please try again.";
     }

     switch (error.code) {
          case "auth/email-already-in-use":
               return "This email is already registered. Please sign in instead.";
          case "auth/invalid-email":
               return "The email format is invalid.";
          case "auth/weak-password":
               return "Password should be at least 6 characters.";
          default:
               return "Unable to create an account at the moment. Please try again.";
     }
};

const Signup = () => {
     const navigate = useNavigate();
     const [fullName, setFullName] = useState("");
     const [email, setEmail] = useState("");
     const [password, setPassword] = useState("");
     const [confirmPassword, setConfirmPassword] = useState("");
     const [acceptTerms, setAcceptTerms] = useState(false);
     const [loading, setLoading] = useState(false);
     const [error, setError] = useState("");

     const handleSubmit = async (event) => {
          event.preventDefault();
          setError("");

          if (!fullName || !email || !password || !confirmPassword) {
               setError("Please fill in all required fields.");
               return;
          }

          if (password !== confirmPassword) {
               setError("Passwords do not match.");
               return;
          }

          if (!acceptTerms) {
               setError("Please agree to the Terms of Use and Privacy Policy.");
               return;
          }

          try {
               setLoading(true);
               const userCredential = await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
               );
               const createdUser = userCredential.user;

               if (fullName) {
                    await updateProfile(createdUser, {
                         displayName: fullName,
                    });
               }

               await setDoc(doc(db, "users", createdUser.uid), {
                    fullName,
                    email,
                    createdAt: serverTimestamp(),
               });
               navigate("/");
          } catch (signupError) {
               console.error("signup error", signupError);
               setError(mapSignupError(signupError));
          } finally {
               setLoading(false);
          }
     };

     return (
          <div className="signup">
               <div className="signup__container">
                    <h1>Create account</h1>
                    <p className="signup__subtitle">
                         Join tazzyo to enjoy personalized shopping, faster checkout, and saved favourites.
                    </p>

                    <form onSubmit={handleSubmit} className="signup__form">
                         <label htmlFor="signupName">Full name</label>
                         <input
                              id="signupName"
                              type="text"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              placeholder="John Doe"
                              autoComplete="name"
                         />

                         <label htmlFor="signupEmail">Email</label>
                         <input
                              id="signupEmail"
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="you@example.com"
                              autoComplete="email"
                         />

                         <label htmlFor="signupPassword">Password</label>
                         <input
                              id="signupPassword"
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="At least 6 characters"
                              autoComplete="new-password"
                         />

                         <label htmlFor="signupConfirmPassword">Re-enter password</label>
                         <input
                              id="signupConfirmPassword"
                              type="password"
                              value={confirmPassword}
                              onChange={(e) => setConfirmPassword(e.target.value)}
                              placeholder="Re-enter password"
                              autoComplete="new-password"
                         />

                         <label className="signup__terms">
                              <input
                                   type="checkbox"
                                   checked={acceptTerms}
                                   onChange={(e) => setAcceptTerms(e.target.checked)}
                              />
                              <span>
                                   I agree to tazzyo's{" "}
                                   <Link to="/terms" className="signup__link">
                                        Terms of Use
                                   </Link>{" "}
                                   and{" "}
                                   <Link to="/privacy" className="signup__link">
                                        Privacy Policy
                                   </Link>
                                   .
                              </span>
                         </label>

                         {error && <p className="signup__error">{error}</p>}

                         <button
                              type="submit"
                              className="signup__submitButton"
                              disabled={loading}
                         >
                              {loading ? "Creating account..." : "Create your account"}
                         </button>
                    </form>

                    <p className="signup__policy">
                         We use your personal information to provide and improve our services. Learn how we process your data in our Privacy Policy.
                    </p>

                    <p className="signup__footer">
                         Already have an account?{" "}
                         <Link to="/login" className="signup__link">
                              Sign in
                         </Link>
                    </p>
               </div>
          </div>
     );
};

export default Signup;

