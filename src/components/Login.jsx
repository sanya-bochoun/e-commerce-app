import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import "./Login.css";

const mapAuthError = (error) => {
     if (!error || !error.code) {
          return "Something went wrong. Please try again.";
     }

     switch (error.code) {
          case "auth/user-not-found":
          case "auth/wrong-password":
               return "Incorrect email or password.";
          case "auth/email-already-in-use":
               return "This email is already registered. Please sign in instead.";
          case "auth/weak-password":
               return "Password should be at least 6 characters.";
          case "auth/invalid-email":
               return "The email format is invalid.";
          default:
               return "Unable to complete the action right now. Please try again.";
     }
};

const Login = () => {
     const navigate = useNavigate();
     const [email, setEmail] = useState("");
     const [password, setPassword] = useState("");
     const [loading, setLoading] = useState(false);
     const [error, setError] = useState("");

     const handleSignIn = async (event) => {
          event.preventDefault();
          setError("");

          if (!email || !password) {
               setError("Please enter both email and password.");
               return;
          }

          try {
               setLoading(true);
               await signInWithEmailAndPassword(auth, email, password);
               navigate("/");
          } catch (error) {
               console.error("signIn error", error);
               setError(mapAuthError(error));
          } finally {
               setLoading(false);
          }
     };

     return (
          <div className="login">
               <div className="login__container">
                    <h1>Sign In</h1>

                    <form onSubmit={handleSignIn} className="login__form">
                         <label htmlFor="loginEmail">Email</label>
                         <input
                              id="loginEmail"
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="you@example.com"
                              autoComplete="email"
                         />

                         <label htmlFor="loginPassword">Password</label>
                         <input
                              id="loginPassword"
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="********"
                              autoComplete="current-password"
                         />

                         {error && <p className="login__error">{error}</p>}

                         <button
                              type="submit"
                              className="login__signInButton"
                              disabled={loading}
                         >
                              {loading ? "Processing..." : "Sign In"}
                         </button>
                    </form>

                    <p className="login__disclaimer">
                         By continuing, you agree to the Terms of Use and Privacy
                         Notice of tazzyo.
                    </p>

                    <Link to="/signup" className="login__registerButton">
                         Create your tazzyo account
                    </Link>
               </div>
          </div>
     );
};

export default Login;
