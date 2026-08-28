// import { useState, useEffect, useRef } from 'react';
//
// const BROKERS = [
//     {
//         id: 'mt4',
//         label: 'MT4',
//         sublabel: 'MetaTrader 4',
//         description: 'Connect with your account login, password, and server.',
//     },
//     {
//         id: 'mt5',
//         label: 'MT5',
//         sublabel: 'MetaTrader 5',
//         description: 'Connect with your account login, password, and server.',
//     },
//     {
//         id: 'ctrader',
//         label: 'cTrader',
//         sublabel: 'Spotware cTrader',
//         description: 'Authorize Kovane through cTrader directly — no password needed.',
//     },
// ];
//
// function CloseIcon() {
//     return (
//         <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
//             <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
//         </svg>
//     );
// }
//
// function AccountConnectionModal({ isOpen, onClose, onConnectMetaApi, onConnectCTrader }) {
//     const [step, setStep] = useState('select');
//     const [selectedBroker, setSelectedBroker] = useState(null);
//     const [status, setStatus] = useState('idle');
//     const [errorMessage, setErrorMessage] = useState(null);
//     const [credentials, setCredentials] = useState({ login: '', password: '', server: '' });
//
//     const firstFieldRef = useRef(null);
//
//     useEffect(() => {
//         if (!isOpen) {
//             const t = setTimeout(() => {
//                 setStep('select');
//                 setSelectedBroker(null);
//                 setStatus('idle');
//                 setErrorMessage(null);
//                 setCredentials({ login: '', password: '', server: '' });
//             }, 200);
//             return () => clearTimeout(t);
//         }
//     }, [isOpen]);
//
//     useEffect(() => {
//         if (!isOpen) return;
//         function handleKeyDown(e) {
//             if (e.key === 'Escape' && status !== 'connecting') onClose();
//         }
//         document.addEventListener('keydown', handleKeyDown);
//         firstFieldRef.current?.focus();
//         return () => document.removeEventListener('keydown', handleKeyDown);
//     }, [isOpen, status, onClose]);
//
//     if (!isOpen) return null;
//
//     function handleSelectBroker(broker) {
//         setSelectedBroker(broker);
//         setErrorMessage(null);
//         setStep('credentials');
//         if (broker === 'ctrader') {
//             setStatus('connecting');
//             setTimeout(onConnectCTrader, 400);
//         }
//     }
//
//     async function handleSubmitCredentials(e) {
//         e.preventDefault();
//         if (!selectedBroker || selectedBroker === 'ctrader') return;
//         setStatus('connecting');
//         setErrorMessage(null);
//         const result = await onConnectMetaApi(selectedBroker, credentials);
//         if (result.ok) {
//             onClose();
//         } else {
//             setStatus('error');
//             setErrorMessage(result.error ?? 'Could not connect. Check your credentials and try again.');
//         }
//     }
//
//     function handleBack() {
//         setStep('select');
//         setSelectedBroker(null);
//         setStatus('idle');
//         setErrorMessage(null);
//     }
//
//     function handleOverlayClick() {
//         if (status !== 'connecting') onClose();
//     }
//
//     const activeBroker = BROKERS.find((b) => b.id === selectedBroker);
//
//     return (
//         <div className="kv-overlay" onClick={handleOverlayClick}>
//             <div
//                 className="kv-modal"
//                 role="dialog"
//                 aria-modal="true"
//                 aria-labelledby="account-connection-title"
//                 onClick={(e) => e.stopPropagation()}
//             >
//                 <div className="kv-hairline" />
//
//                 <header className="kv-header">
//                     <div>
//                         <p className="kv-eyebrow">Step {step === 'select' ? '1' : '2'} of 2</p>
//                         <h2 id="account-connection-title" className="kv-title">
//                             {step === 'select' ? 'Connect an account' : `Connect ${activeBroker?.sublabel}`}
//                         </h2>
//                     </div>
//                     <button
//                         type="button"
//                         className="kv-close"
//                         onClick={onClose}
//                         disabled={status === 'connecting'}
//                         aria-label="Close"
//                     >
//                         <CloseIcon />
//                     </button>
//                 </header>
//
//                 {step === 'select' && (
//                     <div className="kv-broker-grid">
//                         {BROKERS.map((broker, i) => (
//                             <button
//                                 key={broker.id}
//                                 type="button"
//                                 ref={i === 0 ? firstFieldRef : undefined}
//                                 className="kv-broker-card"
//                                 onClick={() => handleSelectBroker(broker.id)}
//                             >
//                                 <span className="kv-broker-label">{broker.label}</span>
//                                 <span className="kv-broker-sublabel">{broker.sublabel}</span>
//                                 <span className="kv-broker-description">{broker.description}</span>
//                             </button>
//                         ))}
//                     </div>
//                 )}
//
//                 {step === 'credentials' && selectedBroker !== 'ctrader' && (
//                     <form className="kv-form" onSubmit={handleSubmitCredentials}>
//                         <label className="kv-field">
//                             <span className="kv-field-label">Account login</span>
//                             <input
//                                 ref={firstFieldRef}
//                                 type="text"
//                                 inputMode="numeric"
//                                 required
//                                 autoComplete="off"
//                                 value={credentials.login}
//                                 onChange={(e) => setCredentials((c) => ({ ...c, login: e.target.value }))}
//                                 className="kv-input"
//                                 placeholder="e.g. 51234567"
//                                 disabled={status === 'connecting'}
//                             />
//                         </label>
//
//                         <label className="kv-field">
//                             <span className="kv-field-label">Password</span>
//                             <input
//                                 type="password"
//                                 required
//                                 autoComplete="off"
//                                 value={credentials.password}
//                                 onChange={(e) => setCredentials((c) => ({ ...c, password: e.target.value }))}
//                                 className="kv-input"
//                                 placeholder="Investor or master password"
//                                 disabled={status === 'connecting'}
//                             />
//                             <span className="kv-field-hint">
//                 The investor (read-only) password is enough for grading — Kovane never places trades.
//               </span>
//                         </label>
//
//                         <label className="kv-field">
//                             <span className="kv-field-label">Server</span>
//                             <input
//                                 type="text"
//                                 required
//                                 autoComplete="off"
//                                 value={credentials.server}
//                                 onChange={(e) => setCredentials((c) => ({ ...c, server: e.target.value }))}
//                                 className="kv-input"
//                                 placeholder="e.g. ICMarketsSC-Demo02"
//                                 disabled={status === 'connecting'}
//                             />
//                         </label>
//
//                         {status === 'error' && errorMessage && <p className="kv-error">{errorMessage}</p>}
//
//                         <div className="kv-actions">
//                             <button type="button" className="kv-btn-secondary" onClick={handleBack} disabled={status === 'connecting'}>
//                                 Back
//                             </button>
//                             <button type="submit" className="kv-btn-primary" disabled={status === 'connecting'}>
//                                 {status === 'connecting' ? 'Connecting…' : 'Connect account'}
//                             </button>
//                         </div>
//                     </form>
//                 )}
//
//                 {step === 'credentials' && selectedBroker === 'ctrader' && (
//                     <div className="kv-oauth-panel">
//                         <div className="kv-spinner" aria-hidden="true" />
//                         <p className="kv-oauth-text">Redirecting to cTrader to authorize Kovane…</p>
//                         <button type="button" className="kv-btn-secondary" onClick={handleBack}>
//                             Cancel
//                         </button>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }
//
// export default function Demo() {
//     const [isOpen, setIsOpen] = useState(true);
//     const [simulateError, setSimulateError] = useState(false);
//     const [log, setLog] = useState([]);
//
//     function pushLog(msg) {
//         setLog((l) => [msg, ...l].slice(0, 5));
//     }
//
//     async function handleConnectMetaApi(broker, creds) {
//         pushLog(`onConnectMetaApi(${broker}, { login: "${creds.login}" })`);
//         await new Promise((r) => setTimeout(r, 1100));
//         if (simulateError) {
//             return { ok: false, error: 'Invalid login, password, or server. Double-check with your broker.' };
//         }
//         return { ok: true };
//     }
//
//     function handleConnectCTrader() {
//         pushLog('onConnectCTrader() → would redirect to OAuth authorize URL');
//         setIsOpen(false);
//     }
//
//     return (
//         <div className="kv-demo-root">
//             <style>{CSS}</style>
//
//             <div className="kv-demo-panel">
//                 <h1 className="kv-demo-title">Kovane · Account Hub</h1>
//                 <p className="kv-demo-subtitle">Preview of the connect-account modal.</p>
//
//                 <button type="button" className="kv-btn-primary kv-demo-open" onClick={() => setIsOpen(true)}>
//                     + Connect account
//                 </button>
//
//                 <label className="kv-demo-toggle">
//                     <input type="checkbox" checked={simulateError} onChange={(e) => setSimulateError(e.target.checked)} />
//                     Simulate MetaApi connection failure
//                 </label>
//
//                 {log.length > 0 && (
//                     <div className="kv-demo-log">
//                         <p className="kv-demo-log-title">Callback log</p>
//                         {log.map((entry, i) => (
//                             <p key={i} className="kv-demo-log-entry">{entry}</p>
//                         ))}
//                     </div>
//                 )}
//             </div>
//
//             <AccountConnectionModal
//                 isOpen={isOpen}
//                 onClose={() => setIsOpen(false)}
//                 onConnectMetaApi={handleConnectMetaApi}
//                 onConnectCTrader={handleConnectCTrader}
//             />
//         </div>
//     );
// }
//
// const CSS = `
// .kv-demo-root {
//   min-height: 100vh;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background: #0d1117;
//   padding: 32px;
//   font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
// }
//
// .kv-demo-panel {
//   width: 100%;
//   max-width: 380px;
//   display: flex;
//   flex-direction: column;
//   align-items: flex-start;
//   gap: 12px;
// }
//
// .kv-demo-title {
//   margin: 0;
//   font-size: 20px;
//   font-weight: 600;
//   color: #f2f5f7;
//   letter-spacing: -0.01em;
// }
//
// .kv-demo-subtitle {
//   margin: 0 0 4px;
//   font-size: 13px;
//   color: #7c828c;
// }
//
// .kv-demo-open {
//   padding: 0 18px;
//   width: auto;
// }
//
// .kv-demo-toggle {
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   margin-top: 8px;
//   font-size: 12.5px;
//   color: #b4b9c2;
//   cursor: pointer;
// }
//
// .kv-demo-log {
//   margin-top: 16px;
//   width: 100%;
//   padding: 12px 14px;
//   border-radius: 10px;
//   border: 1px solid rgba(255,255,255,0.07);
//   background: rgba(255,255,255,0.02);
// }
//
// .kv-demo-log-title {
//   margin: 0 0 6px;
//   font-size: 11px;
//   font-weight: 600;
//   letter-spacing: 0.06em;
//   text-transform: uppercase;
//   color: #3fd6e0;
// }
//
// .kv-demo-log-entry {
//   margin: 0;
//   padding: 3px 0;
//   font-family: ui-monospace, 'SF Mono', Menlo, monospace;
//   font-size: 11.5px;
//   color: #8a9099;
//   word-break: break-all;
// }
//
// .kv-overlay {
//   position: fixed;
//   inset: 0;
//   z-index: 100;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   padding: 24px;
//   background: rgba(4, 6, 9, 0.72);
//   backdrop-filter: blur(6px);
//   animation: kv-fadeIn 0.15s ease-out;
// }
//
// .kv-modal {
//   position: relative;
//   width: 100%;
//   max-width: 440px;
//   border-radius: 14px;
//   border: 1px solid rgba(63, 214, 224, 0.14);
//   background: linear-gradient(180deg, rgba(20, 24, 30, 0.96) 0%, rgba(13, 17, 23, 0.98) 100%);
//   box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.02) inset;
//   overflow: hidden;
//   animation: kv-riseIn 0.18s cubic-bezier(0.2, 0.8, 0.2, 1);
// }
//
// .kv-hairline {
//   position: absolute;
//   top: 0; left: 0; right: 0;
//   height: 1px;
//   background: linear-gradient(90deg, transparent, #3fd6e0, transparent);
//   background-size: 200% 100%;
//   animation: kv-hairlineSweep 3.5s linear infinite;
//   opacity: 0.7;
// }
//
// .kv-header {
//   display: flex;
//   align-items: flex-start;
//   justify-content: space-between;
//   padding: 24px 24px 4px;
// }
//
// .kv-eyebrow {
//   margin: 0 0 6px;
//   font-size: 11px;
//   font-weight: 600;
//   letter-spacing: 0.08em;
//   text-transform: uppercase;
//   color: #3fd6e0;
//   font-variant-numeric: tabular-nums;
// }
//
// .kv-title {
//   margin: 0;
//   font-size: 17px;
//   font-weight: 600;
//   letter-spacing: -0.01em;
//   color: #f2f5f7;
// }
//
// .kv-close {
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   width: 28px;
//   height: 28px;
//   margin-top: -2px;
//   border-radius: 8px;
//   border: 1px solid rgba(255, 255, 255, 0.08);
//   background: rgba(255, 255, 255, 0.02);
//   color: #8a9099;
//   cursor: pointer;
//   transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease;
// }
//
// .kv-close:hover:not(:disabled) {
//   color: #f2f5f7;
//   border-color: rgba(63, 214, 224, 0.3);
//   background: rgba(63, 214, 224, 0.06);
// }
//
// .kv-close:disabled { opacity: 0.4; cursor: not-allowed; }
//
// .kv-broker-grid {
//   display: grid;
//   gap: 8px;
//   padding: 20px 24px 24px;
// }
//
// .kv-broker-card {
//   display: flex;
//   flex-direction: column;
//   align-items: flex-start;
//   gap: 3px;
//   padding: 14px 16px;
//   border-radius: 10px;
//   border: 1px solid rgba(255, 255, 255, 0.07);
//   background: rgba(255, 255, 255, 0.015);
//   text-align: left;
//   cursor: pointer;
//   transition: border-color 0.15s ease, background 0.15s ease, transform 0.1s ease;
// }
//
// .kv-broker-card:hover {
//   border-color: rgba(63, 214, 224, 0.35);
//   background: rgba(63, 214, 224, 0.05);
//   transform: translateY(-1px);
// }
//
// .kv-broker-card:active { transform: translateY(0); }
//
// .kv-broker-label {
//   font-family: ui-monospace, 'SF Mono', Menlo, monospace;
//   font-size: 13px;
//   font-weight: 600;
//   letter-spacing: 0.02em;
//   color: #3fd6e0;
// }
//
// .kv-broker-sublabel { font-size: 13px; font-weight: 500; color: #f2f5f7; }
//
// .kv-broker-description { font-size: 12px; line-height: 1.4; color: #7c828c; margin-top: 2px; }
//
// .kv-form {
//   display: flex;
//   flex-direction: column;
//   gap: 16px;
//   padding: 20px 24px 24px;
// }
//
// .kv-field { display: flex; flex-direction: column; gap: 6px; }
//
// .kv-field-label { font-size: 12px; font-weight: 600; letter-spacing: 0.02em; color: #b4b9c2; }
//
// .kv-input {
//   height: 38px;
//   padding: 0 12px;
//   border-radius: 8px;
//   border: 1px solid rgba(255, 255, 255, 0.09);
//   background: rgba(0, 0, 0, 0.25);
//   color: #f2f5f7;
//   font-size: 13px;
//   font-family: ui-monospace, 'SF Mono', Menlo, monospace;
//   outline: none;
//   transition: border-color 0.15s ease, background 0.15s ease;
//   width: 100%;
//   box-sizing: border-box;
// }
//
// .kv-input::placeholder { color: #565c66; }
// .kv-input:focus { border-color: #3fd6e0; background: rgba(63, 214, 224, 0.04); }
// .kv-input:disabled { opacity: 0.5; }
//
// .kv-field-hint { font-size: 11.5px; line-height: 1.4; color: #6b7078; }
//
// .kv-error {
//   margin: 0;
//   padding: 10px 12px;
//   border-radius: 8px;
//   border: 1px solid rgba(240, 90, 90, 0.25);
//   background: rgba(240, 90, 90, 0.08);
//   color: #f28c8c;
//   font-size: 12.5px;
//   line-height: 1.4;
// }
//
// .kv-actions { display: flex; gap: 8px; margin-top: 4px; }
//
// .kv-btn-primary {
//   flex: 1;
//   height: 38px;
//   border-radius: 8px;
//   border: none;
//   background: #3fd6e0;
//   color: #06131a;
//   font-size: 13px;
//   font-weight: 600;
//   letter-spacing: 0.01em;
//   cursor: pointer;
//   transition: filter 0.15s ease, opacity 0.15s ease;
// }
//
// .kv-btn-primary:hover:not(:disabled) { filter: brightness(1.08); }
// .kv-btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
//
// .kv-btn-secondary {
//   height: 38px;
//   padding: 0 16px;
//   border-radius: 8px;
//   border: 1px solid rgba(255, 255, 255, 0.09);
//   background: transparent;
//   color: #b4b9c2;
//   font-size: 13px;
//   font-weight: 500;
//   cursor: pointer;
//   transition: border-color 0.15s ease, color 0.15s ease;
// }
//
// .kv-btn-secondary:hover:not(:disabled) { border-color: rgba(255, 255, 255, 0.2); color: #f2f5f7; }
// .kv-btn-secondary:disabled { opacity: 0.5; cursor: not-allowed; }
//
// .kv-oauth-panel {
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   gap: 14px;
//   padding: 32px 24px 28px;
//   text-align: center;
// }
//
// .kv-oauth-text { margin: 0; font-size: 13px; color: #b4b9c2; }
//
// .kv-spinner {
//   width: 22px;
//   height: 22px;
//   border-radius: 50%;
//   border: 2px solid rgba(63, 214, 224, 0.2);
//   border-top-color: #3fd6e0;
//   animation: kv-spin 0.8s linear infinite;
// }
//
// @keyframes kv-fadeIn { from { opacity: 0; } to { opacity: 1; } }
// @keyframes kv-riseIn { from { opacity: 0; transform: translateY(6px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
// @keyframes kv-hairlineSweep { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
// @keyframes kv-spin { to { transform: rotate(360deg); } }
//
// @media (prefers-reduced-motion: reduce) {
//   .kv-overlay, .kv-modal, .kv-hairline, .kv-spinner { animation: none; }
// }
// `;