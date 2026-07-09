import React from "react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "./firebase";
import { useNavigate } from "react-router-dom";


export default function Login() {
const navigate= useNavigate();
  async function signin() {
    const provider = new GoogleAuthProvider();
    
    // Request additional Gmail scopes if your backend services need immediate auth delegation
    provider.addScope("https://www.googleapis.com/auth/gmail.readonly");
    provider.addScope("https://www.googleapis.com/auth/gmail.modify");

    try {
      const result = await signInWithPopup(auth, provider);
      //get the date now
      const credential = GoogleAuthProvider.credentialFromResult(result);
      localStorage.setItem("tokenExpiry", Date.now() + 60 * 60 * 1000);
      const token = credential.accessToken;
      const userPayload = result.user;

      // Commit items to local session storage cache
      localStorage.setItem("token", token);
      
      // Save user identification so Rihanyo Admin Dashboard reads it automatically
      const adminName = userPayload.displayName || userPayload.email.split('@')[0];
      localStorage.setItem("user", JSON.stringify({ name: adminName, email: userPayload.email }));

      console.log('Logged in user:', userPayload.email);
      console.log('Access token written to local storage.');
      navigate("/edraft");
      
      // Route programmatically or refresh to step into dashboard workspace layout
      window.location.reload();
    } catch (error) {
      console.error('Sign-in failed:', error);
    }
  }

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <style>{`
        * { box-sizing: border-box; }
        .lg-page {
          min-height:100vh; width:100%;
          font-family:'Inter',sans-serif;
          background: linear-gradient(160deg,#fdf6f0 0%, #f3ecfb 55%, #eef4fb 100%);
          color:#2d2a3e;
          display:flex; align-items:center; justify-content:center;
          padding:24px;
        }
        .lg-brand { position:fixed; top:28px; left:40px; display:flex; align-items:center; gap:10px; }
        .lg-brand-text { font-family:'Fraunces',serif; font-weight:600; font-size:22px; letter-spacing:-0.02em; }

        .lg-envelope-scene { position:relative; width:200px; height:128px; margin:0 auto 32px; }
        .lg-env-shadow { position:absolute; bottom:-14px; left:50%; transform:translateX(-50%); width:150px; height:20px; background:rgba(139,123,255,0.18); border-radius:50%; filter:blur(6px); }
        .lg-env-body { position:absolute; inset:0; margin:auto; width:172px; height:108px; background:#fff; border-radius:16px; box-shadow:0 20px 40px rgba(139,123,255,0.18); animation: lg-float 4s ease-in-out infinite; }
        .lg-env-flap { position:absolute; top:0; left:0; width:0; height:0; border-left:86px solid transparent; border-right:86px solid transparent; border-top:54px solid #f3ecfb; }
        .lg-env-lock { position:absolute; top:38px; left:50%; transform:translateX(-50%); font-size:20px; }
        @keyframes lg-float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }

        .lg-card {
          width:100%; max-width:400px;
          background:#fff; border-radius:20px;
          border:1px solid #e6e2f0;
          box-shadow:0 30px 60px rgba(45,42,62,0.12);
          padding:44px 40px 40px;
          text-align:center;
          animation: lg-pop .35s ease;
        }
        @keyframes lg-pop { from{opacity:0; transform:scale(.96) translateY(8px);} to{opacity:1; transform:scale(1) translateY(0);} }

        .lg-eyebrow { font-size:11.5px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:#8b7bff; margin-bottom:14px; }
        .lg-title { font-family:'Fraunces',serif; font-weight:600; font-size:32px; line-height:1.1; letter-spacing:-0.02em; margin:0 0 10px; }
        .lg-title em { font-style:italic; color:#8b7bff; }
        .lg-sub { font-size:14.5px; color:#6b6480; line-height:1.55; max-width:300px; margin:0 auto 32px; }

        .lg-google-btn {
          width:100%; display:flex; align-items:center; justify-content:center; gap:10px;
          background:linear-gradient(135deg,#8b7bff,#a894ff); color:#fff; border:none;
          padding:15px 20px; border-radius:14px; font-size:15px; font-weight:600;
          font-family:'Inter',sans-serif; cursor:pointer;
          box-shadow:0 8px 24px rgba(139,123,255,0.35);
          transition:transform .15s ease, box-shadow .15s ease;
        }
        .lg-google-btn:hover { transform:translateY(-2px); box-shadow:0 12px 28px rgba(139,123,255,0.45); }
        .lg-google-btn:active { transform:translateY(0); }

        .lg-footnote { margin-top:22px; font-size:12px; color:#b3a8d6; line-height:1.5; }

        @media (max-width:480px){
          .lg-brand { top:20px; left:20px; }
          .lg-card { padding:36px 26px 32px; }
        }
      `}</style>

      <div className="lg-page">
        <div className="lg-brand">
          <div className="lg-brand-text">E-Draft</div>
        </div>

        <section className="lg-card">
          <div className="lg-envelope-scene">
            <div className="lg-env-shadow"></div>
            <div className="lg-env-body">
              <div className="lg-env-flap"></div>
              
            </div>
          </div>

          <div className="lg-eyebrow">Write less. Send more.</div>
          <h1 className="lg-title">Welcome <em>back</em></h1>
          <p className="lg-sub">Sign in with Google to let E-Draft write and send emails for you.</p>

          <button onClick={signin} className="lg-google-btn">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path fill="#fff" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84c-.21 1.13-.84 2.09-1.8 2.73v2.27h2.91c1.7-1.57 2.69-3.88 2.69-6.64z"/>
              <path fill="#fff" d="M9 18c2.43 0 4.47-.8 5.96-2.17l-2.91-2.27c-.81.54-1.84.86-3.05.86-2.35 0-4.34-1.58-5.05-3.71H.9v2.34C2.38 15.98 5.48 18 9 18z"/>
              <path fill="#fff" d="M3.95 10.71a5.41 5.41 0 0 1 0-3.42V4.95H.9a9 9 0 0 0 0 8.1l3.05-2.34z"/>
              <path fill="#fff" d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0 5.48 0 2.38 2.02.9 4.95l3.05 2.34C4.66 5.16 6.65 3.58 9 3.58z"/>
            </svg>
            Sign in with Google
          </button>

          <p className="lg-footnote">Your email stays yours — E-Draft only sends what you approve.</p>
        </section>
      </div>
    </>
  );
}