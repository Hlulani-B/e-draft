import { useState ,useEffect} from "react";
import EmailComposer from "./functions/groq";
import GmailService from "./functions/gmail";
import eDraft from "./functions/edraft";
import Send from "./functions/send";
import { useNavigate } from "react-router-dom";


export default function Edraft() {
    const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [to, setTo] = useState([]); // array of recipient emails you can use elsewhere
  const [toInput, setToInput] = useState("");
  const [toError, setToError] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [prompt, setPrompt] = useState("");
  const [drafting, setDrafting] = useState(false);
  const [toast, setToast] = useState("");


  const draft=new eDraft();
  const send= new Send();
  const ai= new EmailComposer();

  function showToast(text) {
    setToast(text);
    setTimeout(() => setToast(""), 2200);
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  function addRecipient(rawValue) {
    const value = rawValue.trim().replace(/,$/, "");
    if (!value) return;
    if (!isValidEmail(value)) {
      setToError("Invalid emails are not allowed");
      return;
    }
    if (to.includes(value)) {
      setToInput("");
      return;
    }
    setTo((prev) => [...prev, value]);
    setToInput("");
    setToError("");
  }

  function handleToKeyDown(e) {
    if (e.key === "Enter" || e.key === "," || e.key === "Tab") {
      if (toInput.trim()) {
        e.preventDefault();
        addRecipient(toInput);
      }
    } else if (e.key === "Backspace" && !toInput && to.length) {
      setTo((prev) => prev.slice(0, -1));
    }
  }

  function removeRecipient(email) {
    setTo((prev) => prev.filter((r) => r !== email));
  }

  async function draftEmail() {
   
    const token=localStorage.getItem("token");
    const p= await draft.addPrompt(prompt);
    const email_object= await ai.sendPrompt(p);
    setSubject(email_object.subject);
    setMessage(email_object.message);
    setPrompt("");
   
    

   
  }

 async function sendEmail() {
    const token=localStorage.getItem("token");
    await send.email(token,to,subject,message);
    draft.finalise();
    setTo([]);
  setToInput("");
  setToError("");
  setSubject("");
  setMessage("");
  setPrompt("");
  setDrafting(false);
  setToast("");
    showToast("Message sent ");
    setOpen(false);
  }


  useEffect(() => {
  function checkExpiry() {
    const expiry = localStorage.getItem("tokenExpiry");
    if (!expiry || Date.now() > Number(expiry)) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("tokenExpiry");
      navigate("/login");
    }
  }

  checkExpiry(); 

  const interval = setInterval(checkExpiry, 60 * 1000); // re-check every minute

  return () => clearInterval(interval);
}, [navigate]);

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
        .ed-page {
          min-height:100vh; width:100%;
          font-family:'Inter',sans-serif;
          background: linear-gradient(160deg,#fdf6f0 0%, #f3ecfb 55%, #eef4fb 100%);
          color:#2d2a3e;
          display:flex; flex-direction:column;
        }
        .ed-header { padding:28px 40px; display:flex; align-items:center; justify-content:space-between; }
        .ed-logo { display:flex; align-items:center; gap:10px; }
        .ed-logo-mark {
          width:34px;height:34px;border-radius:10px;
          background:linear-gradient(135deg,#8b7bff,#ffb4a2);
          display:flex;align-items:center;justify-content:center; font-size:16px;
        }
        .ed-logo-text { font-family:'Fraunces',serif; font-weight:600; font-size:22px; letter-spacing:-0.02em; }
        .ed-nav { display:flex; gap:28px; font-size:14px; font-weight:500; color:#6b6480; }

        .ed-main { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:40px 20px 100px; }
        .ed-eyebrow { font-size:12px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:#8b7bff; margin-bottom:18px; }
        .ed-h1 { font-family:'Fraunces',serif; font-weight:600; font-size:clamp(38px,6vw,64px); line-height:1.05; letter-spacing:-0.02em; margin:0 0 18px; max-width:720px; }
        .ed-h1 em { font-style:italic; color:#8b7bff; }
        .ed-sub { font-size:17px; color:#6b6480; max-width:480px; margin:0 0 40px; line-height:1.55; }

        .ed-compose-btn {
          background:linear-gradient(135deg,#8b7bff,#a894ff); color:white; border:none;
          padding:16px 36px; border-radius:14px; font-size:16px; font-weight:600;
          font-family:'Inter',sans-serif; cursor:pointer;
          box-shadow:0 8px 24px rgba(139,123,255,0.35);
          transition:transform .15s ease, box-shadow .15s ease;
        }
        .ed-compose-btn:hover { transform:translateY(-2px); box-shadow:0 12px 28px rgba(139,123,255,0.45); }

        .ed-envelope-scene { position:relative; width:220px; height:140px; margin-bottom:36px; }
        .ed-env-shadow { position:absolute; bottom:-14px; left:50%; transform:translateX(-50%); width:160px; height:20px; background:rgba(139,123,255,0.18); border-radius:50%; filter:blur(6px); }
        .ed-env-body { position:absolute; inset:0; margin:auto; width:190px; height:120px; background:#fff; border-radius:16px; box-shadow:0 20px 40px rgba(139,123,255,0.18); animation: ed-float 4s ease-in-out infinite; }
        .ed-env-flap { position:absolute; top:0; left:0; width:0; height:0; border-left:95px solid transparent; border-right:95px solid transparent; border-top:60px solid #f3ecfb; }
        .ed-env-heart { position:absolute; top:44px; left:50%; transform:translateX(-50%); font-size:22px; }
        @keyframes ed-float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }

        .ed-overlay { position:fixed; inset:0; background:rgba(45,42,62,0.45); backdropFilter:blur(3px); display:flex; align-items:center; justify-content:center; padding:20px; z-index:50; }
        .ed-modal { background:#fff; width:100%; max-width:560px; border-radius:20px; box-shadow:0 30px 60px rgba(45,42,62,0.25); overflow:hidden; animation: ed-pop .25s ease; }
        @keyframes ed-pop { from{opacity:0; transform:scale(.96) translateY(8px);} to{opacity:1; transform:scale(1) translateY(0);} }

        .ed-modal-header { padding:22px 26px; background:linear-gradient(135deg,#f3ecfb,#eef4fb); display:flex; align-items:center; justify-content:space-between; }
        .ed-modal-title { font-family:'Fraunces',serif; font-weight:600; font-size:20px; margin:0; }
        .ed-modal-close { border:none; background:rgba(255,255,255,0.7); width:30px; height:30px; border-radius:50%; font-size:16px; cursor:pointer; color:#6b6480; }
        .ed-modal-body { padding:22px 26px 26px; display:flex; flex-direction:column; gap:16px; }

        .ed-field { background:#faf9fc; border:1px solid #e6e2f0; border-radius:12px; padding:12px 14px; transition:border-color .15s ease, box-shadow .15s ease; }
        .ed-field:focus-within { border-color:#8b7bff; box-shadow:0 0 0 3px rgba(139,123,255,0.15); }
        .ed-field label { display:block; font-size:10.5px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#9891ab; margin-bottom:5px; }
        .ed-field input, .ed-field textarea { border:none; outline:none; width:100%; background:transparent; font-family:'Inter',sans-serif; font-size:14.5px; color:#2d2a3e; resize:vertical; }
        .ed-field textarea.msg { min-height:110px; line-height:1.55; }

        .ed-to-field { background:#faf9fc; border:1px solid #e6e2f0; border-radius:12px; padding:10px 14px; transition:border-color .15s ease, box-shadow .15s ease; }
        .ed-to-field.error { border-color:#e0625a; }
        .ed-to-field:focus-within:not(.error) { border-color:#8b7bff; box-shadow:0 0 0 3px rgba(139,123,255,0.15); }
        .ed-to-field label { display:block; font-size:10.5px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#9891ab; margin-bottom:7px; }
        .ed-to-row { display:flex; align-items:center; gap:6px; flex-wrap:wrap; }
        .ed-to-tags { display:flex; align-items:center; gap:6px; flex-wrap:wrap; flex:1; }
        .ed-tag {
          display:flex; align-items:center; gap:6px;
          background:#ece8f7; color:#4a4560;
          border-radius:20px; padding:5px 6px 5px 12px;
          font-size:13px; font-weight:500; white-space:nowrap;
        }
        .ed-tag button {
          border:none; background:rgba(255,255,255,0.7); color:#6b6480;
          width:18px; height:18px; border-radius:50%; font-size:11px;
          display:flex; align-items:center; justify-content:center; cursor:pointer; line-height:1;
        }
        .ed-tag button:hover { background:#fff; color:#2d2a3e; }
        .ed-to-input { border:none; outline:none; background:transparent; flex:1; min-width:120px; font-family:'Inter',sans-serif; font-size:14.5px; color:#2d2a3e; padding:4px 0; }
        .ed-to-help {
          border:none; background:transparent; color:#9891ab; cursor:pointer;
          width:20px; height:20px; border-radius:50%; display:flex; align-items:center; justify-content:center;
          font-size:13px; flex-shrink:0;
        }
        .ed-to-help:hover { color:#6b6480; }
        .ed-to-error { display:flex; align-items:center; gap:6px; color:#d9453d; font-size:12.5px; margin-top:8px; }

        .ed-ai-field { background:linear-gradient(135deg,#f3ecfb,#eef4fb); border:1px solid rgba(139,123,255,0.25); border-radius:12px; padding:14px; }
        .ed-ai-field label { color:#8b7bff; font-weight:700; font-size:10.5px; text-transform:uppercase; letter-spacing:0.08em; display:block; margin-bottom:5px; }
        .ed-ai-field textarea { min-height:80px; line-height:1.5; font-size:14.5px; overflow:hidden; background:transparent; border:none; }
        .ed-ai-field textarea::placeholder { color:#b3a8d6; }

        .ed-ai-row { display:flex; gap:10px; align-items:flex-end; }
        .ed-ai-row .ed-field-wrap { flex:1; }
        .ed-draft-btn { background:#2d2a3e; color:#fff; border:none; border-radius:10px; padding:11px 16px; font-size:13.5px; font-weight:600; cursor:pointer; white-space:nowrap; }
        .ed-draft-btn:hover { background:#463f5e; }
        .ed-draft-btn:disabled { opacity:.6; cursor:default; }

        .ed-modal-footer { display:flex; justify-content:flex-end; padding-top:2px; }
        .ed-send-btn { background:linear-gradient(135deg,#8b7bff,#a894ff); color:#fff; border:none; border-radius:10px; padding:12px 26px; font-size:14px; font-weight:600; cursor:pointer; box-shadow:0 6px 16px rgba(139,123,255,0.3); }
        .ed-send-btn:hover { background:linear-gradient(135deg,#7a68ff,#9a86ff); }

        .ed-toast { position:fixed; bottom:26px; left:50%; transform:translateX(-50%) translateY(20px); background:#2d2a3e; color:#fff; padding:12px 22px; border-radius:10px; font-size:14px; opacity:0; pointer-events:none; transition:all .25s ease; z-index:60; }
        .ed-toast.show { opacity:1; transform:translateX(-50%) translateY(0); }

        @media (max-width:600px){ .ed-header { padding:20px; } .ed-nav { display:none; } }
      `}</style>

      <div className="ed-page">
        <div className="ed-header">
          <div className="ed-logo">
            
            <div className="ed-logo-text">E-Draft</div>
          </div>
          <div className="ed-nav">
            <span>Inbox</span>
            <span>Templates</span>
            <span>Settings</span>
          </div>
        </div>

        <div className="ed-main">
          <div className="ed-eyebrow">Write less. Send more.</div>
          <div className="ed-envelope-scene">
            <div className="ed-env-shadow"></div>
            <div className="ed-env-body">
              <div className="ed-env-flap"></div>
              <div className="ed-env-heart">💌</div>
            </div>
          </div>
          <h1 className="ed-h1">
            Let AI write your <em>next email</em>
          </h1>
          <p className="ed-sub">Tell E-Draft what you need to say. It writes the email — you just hit send.</p>
          <button className="ed-compose-btn" onClick={() =>{ 
            
            
            
            
            setOpen(true);
            draft.init();
            
            
            }}>
             Compose email
          </button>
        </div>

        {open && (
          <div
            className="ed-overlay"
            onClick={(e) => e.target === e.currentTarget && setOpen(false)}
          >
            <div className="ed-modal">
              <div className="ed-modal-header">
                <h2 className="ed-modal-title">New message</h2>
                <button className="ed-modal-close" onClick={() => setOpen(false)}>✕</button>
              </div>
              <div className="ed-modal-body">
                <div className={`ed-to-field ${toError ? "error" : ""}`}>
                  <label>To</label>
                  <div className="ed-to-row">
                    <div className="ed-to-tags">
                      {to.map((email) => (
                        <span className="ed-tag" key={email}>
                          {email}
                          <button type="button" onClick={() => removeRecipient(email)}>✕</button>
                        </span>
                      ))}
                      <input
                        className="ed-to-input"
                        type="text"
                        placeholder={to.length ? "" : "email@example.com"}
                        value={toInput}
                        onChange={(e) => {
                          setToInput(e.target.value);
                          if (toError) setToError("");
                        }}
                        onKeyDown={handleToKeyDown}
                        onBlur={() => toInput.trim() && addRecipient(toInput)}
                      />
                    </div>
                    <button
                      type="button"
                      className="ed-to-help"
                      title="Type an email and press Enter or comma to add it"
                    >
                      ?
                    </button>
                  </div>
                  {toError && (
                    <div className="ed-to-error"> {toError}</div>
                  )}
                </div>

                <div className="ed-field">
                  <label>Subject</label>
                  <input type="text" placeholder="Add a subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
                </div>
                <div className="ed-field">
                  <label>Message</label>
                  <textarea className="msg" placeholder="Write your thoughts here..." value={message} onChange={(e) => setMessage(e.target.value)} />
                </div>

                <div className="ed-ai-field">
                  <label>Draft or polish this for me</label>
                  <div className="ed-ai-row">
                    <div className="ed-field-wrap">
                      <textarea
                        placeholder="e.g. 'Write an apology email for being late'"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        style={{width:"25vw"}}
                      />
                    </div>
                    <button className="ed-draft-btn" onClick={draftEmail} disabled={drafting}>
                      {drafting ? "…" : "Draft"}
                    </button>
                  </div>
                </div>

                <div className="ed-modal-footer">
                  <button className="ed-send-btn" onClick={sendEmail}>Send message</button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={`ed-toast ${toast ? "show" : ""}`}>{toast}</div>
      </div>
    </>
  );
}