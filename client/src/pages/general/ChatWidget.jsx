// import React, { useEffect, useRef, useState } from "react";
// import axios from "axios";

// const API = "http://localhost:5000/api/chatbot";

// export default function ChatWidget({ userEmail }) {
//   const [open, setOpen] = useState(false);
//   const [msgs, setMsgs] = useState([]);
//   const [input, setInput] = useState("");
//   const [ttsOn, setTtsOn] = useState(false);
//   const [listening, setListening] = useState(false);

//   const fileRef = useRef();
//   const listRef = useRef();
//   const sessionId = useRef(
//     localStorage.getItem("pp_sessionId") || crypto.randomUUID()
//   );

//   /* Save sessionId */
//   useEffect(() => {
//     localStorage.setItem("pp_sessionId", sessionId.current);
//   }, []);

//   /* Load existing chat history */
//   useEffect(() => {
//     if (!open) return;

//     (async () => {
//       try {
//         const { data } = await axios.get(`${API}/history`, {
//           params: { sessionId: sessionId.current },
//         });

//         if (data.length) {
//           setMsgs(data.map((m) => ({ role: m.role, text: m.text })));
//         } else {
//           setMsgs([
//             {
//               role: "bot",
//               text: "Hi! I can help with resumes, HR emails, company prep, career roadmaps, job recommendations, document checking, motivation and portal issues.",
//             },
//           ]);
//         }
//       } catch {
//         setMsgs([{ role: "bot", text: "Hello! How can I assist you today?" }]);
//       }
//     })();
//   }, [open]);

//   /* Auto-scroll */
//   useEffect(() => {
//     listRef.current?.scrollTo({
//       top: listRef.current.scrollHeight,
//       behavior: "smooth",
//     });
//   }, [msgs]);

//   /* Typing animation for bot replies */
//   const typeReply = (fullText) => {
//     const chars = [...fullText];
//     let i = 0;

//     const interval = setInterval(() => {
//       i++;
//       setMsgs((prev) => {
//         const arr = [...prev];
//         const last = arr[arr.length - 1];
//         if (last?.role === "bot") last.text = chars.slice(0, i).join("");
//         return arr;
//       });

//       if (i >= chars.length) clearInterval(interval);
//     }, 12);
//   };

//   /* SEND MESSAGE */
//   const send = async (text) => {
//     if (!text.trim()) return;

//     // Add user message
//     setMsgs((prev) => [...prev, { role: "user", text }]);
//     setInput("");

//     // Add empty bot placeholder
//     setMsgs((prev) => [...prev, { role: "bot", text: "" }]);

//     try {
//       const { data } = await axios.post(`${API}/message`, {
//         text,
//         sessionId: sessionId.current,
//         userEmail: userEmail || null,
//       });

//       // Animate reply
//       typeReply(data.reply);

//       // Text-to-speech
//       if (ttsOn) {
//         const u = new SpeechSynthesisUtterance(data.reply);
//         window.speechSynthesis.cancel();
//         window.speechSynthesis.speak(u);
//       }

//       // Ask for file upload
//       if (data.action?.expectUpload) {
//         setMsgs((prev) => [
//           ...prev,
//           { role: "bot", text: "Please upload a PDF/DOCX using the clip icon." },
//         ]);
//       }

//       // Suggest ticket creation
//       if (data.action?.suggestTicket) {
//         setMsgs((prev) => [
//           ...prev,
//           {
//             role: "bot",
//             text: "Looks like a technical issue. Type: ‘create a ticket about <issue>’.",
//           },
//         ]);
//       }
//     } catch (err) {
//       setMsgs((prev) => [
//         ...prev,
//         { role: "bot", text: "⚠️ Error connecting to server." },
//       ]);
//     }
//   };

//   /* FILE UPLOAD */
//   const uploadDoc = async (file) => {
//     const form = new FormData();
//     form.append("file", file);

//     setMsgs((prev) => [...prev, { role: "user", text: `Uploaded: ${file.name}` }]);
//     setMsgs((prev) => [...prev, { role: "bot", text: "" }]);

//     try {
//       const { data } = await axios.post(`${API}/upload`, form, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       typeReply(data.reply);
//     } catch {
//       setMsgs((prev) => [
//         ...prev,
//         { role: "bot", text: "Could not analyze the document." },
//       ]);
//     }
//   };

//   /* VOICE INPUT */
//   const startListening = () => {
//     const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
//     if (!SR) return alert("Speech Recognition not supported.");

//     const recog = new SR();
//     recog.lang = "en-US";

//     recog.onstart = () => setListening(true);
//     recog.onend = () => setListening(false);

//     recog.onresult = (e) => {
//       const text = e.results[0][0].transcript;
//       setInput(text);
//     };

//     recog.start();
//   };

//   /* Reset conversation */
//   const resetChat = async () => {
//     await axios.post(`${API}/reset`, { sessionId: sessionId.current });
//     setMsgs([{ role: "bot", text: "Chat reset. How can I help now?" }]);
//   };

//   const quickBtns = [
//     { label: "Resume Bullets", text: "Generate strong resume bullet points." },
//     { label: "HR Email", text: "Write an email to HR about application status." },
//     { label: "Company Prep", text: "How do I prepare for Infosys interview?" },
//     { label: "Job Reco", text: "Suggest job roles for Java + SQL student." },
//     { label: "Roadmap", text: "Create a roadmap to become a full-stack developer." },
//     { label: "Doc Check", text: "Check my resume for errors." },
//     { label: "Motivate", text: "I am stressed about placements." },
//     { label: "Stats", text: "Show placement statistics for this month." },
//   ];

//   return (
//     <div className="fixed bottom-5 right-5 z-50">

//       {/* CHAT WINDOW */}
//       {open && (
//         <div className="w-96 h-[560px] bg-white rounded-2xl shadow-2xl border overflow-hidden flex flex-col">
          
//           {/* HEADER */}
//           <div className="px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-between">
//             <div className="font-semibold">Placement Assistant</div>
//             <div className="flex items-center gap-2">
//               <button onClick={() => setTtsOn((v) => !v)}>🔊</button>
//               <button onClick={startListening}>🎤</button>
//               <button onClick={resetChat}>♻️</button>
//               <button onClick={() => setOpen(false)}>✖</button>
//             </div>
//           </div>

//           {/* QUICK BUTTONS */}
//           <div className="p-3 grid grid-cols-4 gap-2 border-b">
//             {quickBtns.map((q, i) => (
//               <button
//                 key={i}
//                 onClick={() => send(q.text)}
//                 className="text-xs bg-gray-100 hover:bg-gray-200 rounded-lg px-2 py-1"
//               >
//                 {q.label}
//               </button>
//             ))}
//           </div>

//           {/* MESSAGES */}
//           <div ref={listRef} className="flex-1 p-3 overflow-auto space-y-2">
//             {msgs.map((m, i) => (
//               <div
//                 key={i}
//                 className={`max-w-[85%] px-3 py-2 rounded-xl whitespace-pre-wrap ${
//                   m.role === "bot"
//                     ? "bg-purple-50 text-gray-800"
//                     : "bg-indigo-600 text-white ml-auto"
//                 }`}
//               >
//                 {m.text}
//               </div>
//             ))}
//           </div>

//           {/* INPUT AREA */}
//           <div className="p-3 border-t flex items-center gap-2">
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && send(input)}
//               className="flex-1 border rounded-xl px-3 py-2"
//               placeholder="Type your message…"
//             />
//             <button onClick={() => send(input)} className="px-3 py-2 bg-indigo-600 text-white rounded-xl">
//               Send
//             </button>
//             <input
//               type="file"
//               ref={fileRef}
//               className="hidden"
//               accept=".pdf,.docx"
//               onChange={(e) => e.target.files[0] && uploadDoc(e.target.files[0])}
//             />
//             <button
//               onClick={() => fileRef.current.click()}
//               className="px-3 py-2 border rounded-xl"
//             >
//               📎
//             </button>
//           </div>
//         </div>
//       )}

//       {/* OPEN BUTTON */}
//       {!open && (
//         <button
//           onClick={() => setOpen(true)}
//           className="px-4 py-3 rounded-full shadow-xl text-white bg-gradient-to-r from-indigo-600 to-purple-600"
//         >
//           Ask Assistant 💬
//         </button>
//       )}
//     </div>
//   );
// }








// import React, { useEffect, useRef, useState } from "react";
// import axios from "axios";

// const API = "http://localhost:5000/api/chatbot";

// export default function ChatWidget({ userEmail }) {
//   const [open, setOpen] = useState(false);
//   const [msgs, setMsgs] = useState([]);
//   const [input, setInput] = useState("");
//   const [ttsOn, setTtsOn] = useState(false);
//   const [listening, setListening] = useState(false);

//   const fileRef = useRef();
//   const listRef = useRef();

//   // 🔊 Global speech object (fixes TTS not working)
//   const utterRef = useRef(new SpeechSynthesisUtterance());

//   const sessionId = useRef(
//     localStorage.getItem("pp_sessionId") || crypto.randomUUID()
//   );

//   /* Save sessionId */
//   useEffect(() => {
//     localStorage.setItem("pp_sessionId", sessionId.current);
//   }, []);

//   /* Load chat history */
//   useEffect(() => {
//     if (!open) return;

//     (async () => {
//       try {
//         const { data } = await axios.get(`${API}/history`, {
//           params: { sessionId: sessionId.current },
//         });

//         if (data.length) {
//           setMsgs(data.map((m) => ({ role: m.role, text: m.text })));
//         } else {
//           setMsgs([
//             {
//               role: "bot",
//               text:
//                 "Hi! I can help with resumes, HR emails, company prep, roadmaps, job recommendations, document checks, motivation & portal issues.",
//             },
//           ]);
//         }
//       } catch {
//         setMsgs([{ role: "bot", text: "Hello! How can I help you today?" }]);
//       }
//     })();
//   }, [open]);

//   /* Auto-scroll */
//   useEffect(() => {
//     listRef.current?.scrollTo({
//       top: listRef.current.scrollHeight,
//       behavior: "smooth",
//     });
//   }, [msgs]);

//   /* Typing animation */
//   const typeReply = (fullText) => {
//     const chars = [...fullText];
//     let i = 0;

//     const interval = setInterval(() => {
//       i++;

//       setMsgs((prev) => {
//         const arr = [...prev];
//         const last = arr[arr.length - 1];
//         if (last?.role === "bot") last.text = chars.slice(0, i).join("");
//         return arr;
//       });

//       if (i >= chars.length) clearInterval(interval);
//     }, 12);
//   };

//   /* 🔊 Toggle TTS */
//   const toggleTTS = () => {
//     if (ttsOn) {
//       window.speechSynthesis.cancel(); // stop any speaking
//       setTtsOn(false);
//     } else {
//       // Unlock audio on first click (Chrome autoplay fix)
//       utterRef.current.text = "Voice enabled.";
//       window.speechSynthesis.speak(utterRef.current);

//       setTtsOn(true);
//     }
//   };

//   /* Speak text */
//   const speakText = (text) => {
//     if (!ttsOn) return;

//     window.speechSynthesis.cancel(); // stop previous speech
//     utterRef.current.text = text;
//     utterRef.current.rate = 1;
//     utterRef.current.pitch = 1;
//     utterRef.current.lang = "en-US";

//     window.speechSynthesis.speak(utterRef.current);
//   };

//   /* SEND MESSAGE */
//   const send = async (text) => {
//     if (!text.trim()) return;

//     setMsgs((prev) => [...prev, { role: "user", text }]);
//     setInput("");

//     // Placeholder bot message
//     setMsgs((prev) => [...prev, { role: "bot", text: "" }]);

//     try {
//       const { data } = await axios.post(`${API}/message`, {
//         text,
//         sessionId: sessionId.current,
//         userEmail: userEmail || null,
//       });

//       typeReply(data.reply);
//       speakText(data.reply); // 🔊 speak bot reply

//       if (data.action?.expectUpload) {
//         setMsgs((p) => [
//           ...p,
//           { role: "bot", text: "Please upload a PDF/DOCX using the clip icon." },
//         ]);
//       }

//       if (data.action?.suggestTicket) {
//         setMsgs((p) => [
//           ...p,
//           {
//             role: "bot",
//             text: "Looks like a technical issue. Type: ‘create a ticket about <issue>’.",
//           },
//         ]);
//       }
//     } catch {
//       setMsgs((prev) => [
//         ...prev,
//         { role: "bot", text: "⚠️ Server error. Try again." },
//       ]);
//     }
//   };

//   /* FILE UPLOAD */
//   const uploadDoc = async (file) => {
//     const form = new FormData();
//     form.append("file", file);

//     setMsgs((p) => [...p, { role: "user", text: `Uploaded: ${file.name}` }]);
//     setMsgs((p) => [...p, { role: "bot", text: "" }]);

//     try {
//       const { data } = await axios.post(`${API}/upload`, form, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       typeReply(data.reply);
//       speakText(data.reply); // 🔊 speak document analysis
//     } catch {
//       setMsgs((p) => [
//         ...p,
//         { role: "bot", text: "Could not analyze the document." },
//       ]);
//     }
//   };

//   /* VOICE INPUT */
//   const startListening = () => {
//     const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
//     if (!SR) return alert("Speech Recognition not supported.");

//     const recog = new SR();
//     recog.lang = "en-US";

//     recog.onstart = () => setListening(true);
//     recog.onend = () => setListening(false);

//     recog.onresult = (e) => {
//       setInput(e.results[0][0].transcript);
//     };

//     recog.start();
//   };

//   /* Reset Chat */
//   const resetChat = async () => {
//     await axios.post(`${API}/reset`, { sessionId: sessionId.current });
//     window.speechSynthesis.cancel();
//     setMsgs([{ role: "bot", text: "Chat reset. How can I help now?" }]);
//   };

//   /* Quick buttons */
//   const quickBtns = [
//     { label: "Resume Bullets", text: "Generate strong resume bullet points." },
//     { label: "HR Email", text: "Write an email to HR about application status." },
//     { label: "Company Prep", text: "How do I prepare for Infosys interview?" },
//     { label: "Job Reco", text: "Suggest job roles for Java + SQL student." },
//     { label: "Roadmap", text: "Create a roadmap to become a full-stack developer." },
//     { label: "Doc Check", text: "Check my resume for errors." },
//     { label: "Motivate", text: "I am stressed about placements." },
//     { label: "Stats", text: "Show placement statistics for this month." },
//   ];

//   return (
//     <div className="fixed bottom-5 right-5 z-50">
//       {open && (
//         <div className="w-96 h-[560px] bg-white shadow-2xl rounded-2xl border overflow-hidden flex flex-col">

//           {/* HEADER */}
//           <div className="px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-between">
//             <span className="font-semibold">Placement Assistant</span>
//             <div className="flex items-center gap-2">
//               <button onClick={toggleTTS}>
//                 {ttsOn ? "🔇" : "🔊"}
//               </button>
//               <button onClick={startListening}>🎤</button>
//               <button onClick={resetChat}>♻️</button>
//               <button onClick={() => setOpen(false)}>✖</button>
//             </div>
//           </div>

//           {/* QUICK BUTTONS */}
//           <div className="p-3 grid grid-cols-4 gap-2 border-b">
//             {quickBtns.map((q, i) => (
//               <button
//                 key={i}
//                 onClick={() => send(q.text)}
//                 className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-lg"
//               >
//                 {q.label}
//               </button>
//             ))}
//           </div>

//           {/* CHAT MESSAGES */}
//           <div ref={listRef} className="flex-1 overflow-auto p-3 space-y-2">
//             {msgs.map((m, i) => (
//               <div
//                 key={i}
//                 className={`max-w-[85%] px-3 py-2 rounded-xl whitespace-pre-wrap ${
//                   m.role === "bot"
//                     ? "bg-purple-50 text-gray-800"
//                     : "bg-indigo-600 text-white ml-auto"
//                 }`}
//               >
//                 {m.text}
//               </div>
//             ))}
//           </div>

//           {/* INPUT BAR */}
//           <div className="p-3 border-t flex items-center gap-2">
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && send(input)}
//               className="flex-1 border rounded-xl px-3 py-2"
//               placeholder="Type your message…"
//             />
//             <button
//               onClick={() => send(input)}
//               className="px-3 py-2 bg-indigo-600 text-white rounded-xl"
//             >
//               Send
//             </button>

//             <input
//               type="file"
//               ref={fileRef}
//               className="hidden"
//               accept=".pdf,.docx"
//               onChange={(e) => uploadDoc(e.target.files[0])}
//             />
//             <button
//               onClick={() => fileRef.current.click()}
//               className="px-3 py-2 border rounded-xl"
//             >
//               📎
//             </button>
//           </div>

//         </div>
//       )}

//       {!open && (
//         <button
//           onClick={() => setOpen(true)}
//           className="px-4 py-3 rounded-full shadow-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
//         >
//           Ask Assistant 💬
//         </button>
//       )}
//     </div>
//   );
// }






// import React, { useEffect, useRef, useState } from "react";
// import axios from "axios";

// const API = "http://localhost:5000/api/chatbot";

// export default function ChatWidget({ userEmail }) {
//   const [open, setOpen] = useState(false);
//   const [msgs, setMsgs] = useState([]);
//   const [input, setInput] = useState("");
//   const [ttsOn, setTtsOn] = useState(false);
//   const [listening, setListening] = useState(false);

//   const fileRef = useRef();
//   const listRef = useRef();

//   // 🔊 Global speech object
//   const utterRef = useRef(new SpeechSynthesisUtterance());

//   const sessionId = useRef(
//     localStorage.getItem("pp_sessionId") || crypto.randomUUID()
//   );

//   /* Save sessionId */
//   useEffect(() => {
//     localStorage.setItem("pp_sessionId", sessionId.current);
//   }, []);

//   /* Load chat history */
//   useEffect(() => {
//     if (!open) return;

//     (async () => {
//       try {
//         const { data } = await axios.get(`${API}/history`, {
//           params: { sessionId: sessionId.current },
//         });

//         if (data.length) {
//           setMsgs(data.map((m) => ({ role: m.role, text: m.text })));
//         } else {
//           setMsgs([
//             {
//               role: "bot",
//               text:
//                 "Hi! I can help with resumes, HR emails, company prep, roadmaps, job recommendations, document checks, motivation & portal issues.",
//             },
//           ]);
//         }
//       } catch {
//         setMsgs([{ role: "bot", text: "Hello! How can I help you today?" }]);
//       }
//     })();
//   }, [open]);

//   /* Auto-scroll */
//   useEffect(() => {
//     listRef.current?.scrollTo({
//       top: listRef.current.scrollHeight,
//       behavior: "smooth",
//     });
//   }, [msgs]);

//   /* Typing animation */
//   const typeReply = (fullText) => {
//     const chars = [...fullText];
//     let i = 0;

//     const interval = setInterval(() => {
//       i++;

//       setMsgs((prev) => {
//         const arr = [...prev];
//         const last = arr[arr.length - 1];
//         if (last?.role === "bot") last.text = chars.slice(0, i).join("");
//         return arr;
//       });

//       if (i >= chars.length) clearInterval(interval);
//     }, 12);
//   };

//   /* 🔊 Toggle TTS (fixed version) */
//   const toggleTTS = () => {
//     if (ttsOn) {
//       // Turn OFF — stop speaking
//       window.speechSynthesis.cancel();
//       setTtsOn(false);
//     } else {
//       // Turn ON — unlock audio silently (Chrome autoplay fix)
//       try {
//         const unlock = new SpeechSynthesisUtterance("");
//         window.speechSynthesis.speak(unlock);
//       } catch {}

//       setTtsOn(true);
//     }
//   };

//   /* Speak text */
//   const speakText = (text) => {
//     if (!ttsOn) return;

//     window.speechSynthesis.cancel();
//     utterRef.current.text = text;
//     utterRef.current.rate = 1;
//     utterRef.current.pitch = 1;
//     utterRef.current.lang = "en-US";

//     window.speechSynthesis.speak(utterRef.current);
//   };

//   /* SEND MESSAGE */
//   const send = async (text) => {
//     if (!text.trim()) return;

//     setMsgs((prev) => [...prev, { role: "user", text }]);
//     setInput("");

//     // Placeholder bot message
//     setMsgs((prev) => [...prev, { role: "bot", text: "" }]);

//     try {
//       const { data } = await axios.post(`${API}/message`, {
//         text,
//         sessionId: sessionId.current,
//         userEmail: userEmail || null,
//       });

//       typeReply(data.reply);
//       speakText(data.reply);

//       if (data.action?.expectUpload) {
//         setMsgs((p) => [
//           ...p,
//           { role: "bot", text: "Please upload a PDF/DOCX using the clip icon." },
//         ]);
//       }

//       if (data.action?.suggestTicket) {
//         setMsgs((p) => [
//           ...p,
//           {
//             role: "bot",
//             text: "Looks like a technical issue. Type: ‘create a ticket about <issue>’.",
//           },
//         ]);
//       }
//     } catch {
//       setMsgs((prev) => [
//         ...prev,
//         { role: "bot", text: "⚠️ Server error. Try again." },
//       ]);
//     }
//   };

//   /* FILE UPLOAD */
//   const uploadDoc = async (file) => {
//     const form = new FormData();
//     form.append("file", file);

//     setMsgs((p) => [...p, { role: "user", text: `Uploaded: ${file.name}` }]);
//     setMsgs((p) => [...p, { role: "bot", text: "" }]);

//     try {
//       const { data } = await axios.post(`${API}/upload`, form, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       typeReply(data.reply);
//       speakText(data.reply);
//     } catch {
//       setMsgs((p) => [
//         ...p,
//         { role: "bot", text: "Could not analyze the document." },
//       ]);
//     }
//   };

//   /* VOICE INPUT */
//   const startListening = () => {
//     const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
//     if (!SR) return alert("Speech Recognition not supported.");

//     const recog = new SR();
//     recog.lang = "en-US";

//     recog.onstart = () => setListening(true);
//     recog.onend = () => setListening(false);

//     recog.onresult = (e) => {
//       setInput(e.results[0][0].transcript);
//     };

//     recog.start();
//   };

//   /* Reset Chat */
//   const resetChat = async () => {
//     await axios.post(`${API}/reset`, { sessionId: sessionId.current });
//     window.speechSynthesis.cancel();

//     setMsgs([{ role: "bot", text: "Chat reset. How can I help now?" }]);
//   };

//   /* Quick buttons */
//   const quickBtns = [
//     { label: "Resume Bullets", text: "Generate strong resume bullet points." },
//     { label: "HR Email", text: "Write an email to HR about application status." },
//     { label: "Company Prep", text: "How do I prepare for Infosys interview?" },
//     { label: "Job Reco", text: "Suggest job roles for Java + SQL student." },
//     { label: "Roadmap", text: "Create a roadmap to become a full-stack developer." },
//     { label: "Doc Check", text: "Check my resume for errors." },
//     { label: "Motivate", text: "I am stressed about placements." },
//     { label: "Stats", text: "Show placement statistics for this month." },
//   ];

//   return (
//     <div className="fixed bottom-5 right-5 z-50">
//       {open && (
//         <div className="w-96 h-[560px] bg-white shadow-2xl rounded-2xl border overflow-hidden flex flex-col">

//           {/* HEADER */}
//           <div className="px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-between">
//             <span className="font-semibold">Placement Assistant</span>
//             <div className="flex items-center gap-2">
//               <button onClick={toggleTTS}>
//                 {ttsOn ? "🔊" : "🔇"}
//               </button>
//               <button onClick={startListening}>🎤</button>
//               <button onClick={resetChat}>♻️</button>
//               <button onClick={() => setOpen(false)}>✖</button>
//             </div>
//           </div>

//           {/* QUICK BUTTONS */}
//           <div className="p-3 grid grid-cols-4 gap-2 border-b">
//             {quickBtns.map((q, i) => (
//               <button
//                 key={i}
//                 onClick={() => send(q.text)}
//                 className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-lg"
//               >
//                 {q.label}
//               </button>
//             ))}
//           </div>

//           {/* CHAT MESSAGES */}
//           <div ref={listRef} className="flex-1 overflow-auto p-3 space-y-2">
//             {msgs.map((m, i) => (
//               <div
//                 key={i}
//                 className={`max-w-[85%] px-3 py-2 rounded-xl whitespace-pre-wrap ${
//                   m.role === "bot"
//                     ? "bg-purple-50 text-gray-800"
//                     : "bg-indigo-600 text-white ml-auto"
//                 }`}
//               >
//                 {m.text}
//               </div>
//             ))}
//           </div>

//           {/* INPUT BAR */}
//           <div className="p-3 border-t flex items-center gap-2">
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && send(input)}
//               className="flex-1 border rounded-xl px-3 py-2"
//               placeholder="Type your message…"
//             />
//             <button
//               onClick={() => send(input)}
//               className="px-3 py-2 bg-indigo-600 text-white rounded-xl"
//             >
//               Send
//             </button>

//             <input
//               type="file"
//               ref={fileRef}
//               className="hidden"
//               accept=".pdf,.docx"
//               onChange={(e) => uploadDoc(e.target.files[0])}
//             />
//             <button
//               onClick={() => fileRef.current.click()}
//               className="px-3 py-2 border rounded-xl"
//             >
//               📎
//             </button>
//           </div>

//         </div>
//       )}

//       {!open && (
//         <button
//           onClick={() => setOpen(true)}
//           className="px-4 py-3 rounded-full shadow-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
//         >
//           Ask Assistant 💬
//         </button>
//       )}
//     </div>
//   );
// }






import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/chatbot";

export default function ChatWidget({ userEmail }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");
  const [ttsOn, setTtsOn] = useState(false);
  const [listening, setListening] = useState(false);

  // NEW FEATURES
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [speechRate, setSpeechRate] = useState(1); // speed 0.5 → 2
  const [liveListen, setLiveListen] = useState(false); // continuous mode

  const recogRef = useRef(null);
  const utterRef = useRef(new SpeechSynthesisUtterance());

  const fileRef = useRef();
  const listRef = useRef();

  const sessionId = useRef(
    localStorage.getItem("pp_sessionId") || crypto.randomUUID()
  );

  /* Load available voices */
  useEffect(() => {
    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      setVoices(v);
      if (v.length > 0 && !selectedVoice) {
        setSelectedVoice(v[0]);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  /* Save sessionId */
  useEffect(() => {
    localStorage.setItem("pp_sessionId", sessionId.current);
  }, []);

  /* Load chat history */
  useEffect(() => {
    if (!open) return;

    (async () => {
      try {
        const { data } = await axios.get(`${API}/history`, {
          params: { sessionId: sessionId.current },
        });

        if (data.length) {
          setMsgs(data.map((m) => ({ role: m.role, text: m.text })));
        } else {
          setMsgs([
            {
              role: "bot",
              text:
                "Hi! I can help with resumes, HR emails, company prep, roadmaps, job recommendations, document checks, motivation & portal issues.",
            },
          ]);
        }
      } catch {
        setMsgs([{ role: "bot", text: "Hello! How can I help you today?" }]);
      }
    })();
  }, [open]);

  /* Auto-scroll */
  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [msgs]);

  /* Typing animation */
  const typeReply = (fullText) => {
    const chars = [...fullText];
    let i = 0;

    const interval = setInterval(() => {
      i++;

      setMsgs((prev) => {
        const arr = [...prev];
        const last = arr[arr.length - 1];
        if (last?.role === "bot") last.text = chars.slice(0, i).join("");
        return arr;
      });

      if (i >= chars.length) clearInterval(interval);
    }, 12);
  };

  /* 🔊 Toggle TTS */
  const toggleTTS = () => {
    if (ttsOn) {
      window.speechSynthesis.cancel();
      setTtsOn(false);
    } else {
      try {
        const unlock = new SpeechSynthesisUtterance("");
        window.speechSynthesis.speak(unlock);
      } catch {}
      setTtsOn(true);
    }
  };

  /* 🔊 Speak with voice + rate */
  const speakText = (text) => {
    if (!ttsOn) return;

    window.speechSynthesis.cancel();
    utterRef.current.text = text;
    utterRef.current.rate = speechRate;
    utterRef.current.pitch = 1;
    utterRef.current.lang = "en-US";

    if (selectedVoice) utterRef.current.voice = selectedVoice;

    window.speechSynthesis.speak(utterRef.current);
  };

  /* NEW: Pause / Resume Speaking */
  const pauseSpeech = () => window.speechSynthesis.pause();
  const resumeSpeech = () => window.speechSynthesis.resume();

  /* SEND MESSAGE */
  const send = async (text) => {
    if (!text.trim()) return;

    setMsgs((prev) => [...prev, { role: "user", text }]);
    setInput("");

    setMsgs((prev) => [...prev, { role: "bot", text: "" }]);

    try {
      const { data } = await axios.post(`${API}/message`, {
        text,
        sessionId: sessionId.current,
        userEmail: userEmail || null,
      });

      typeReply(data.reply);
      speakText(data.reply);

      if (data.action?.expectUpload) {
        setMsgs((p) => [
          ...p,
          { role: "bot", text: "Please upload a PDF/DOCX using the clip icon." },
        ]);
      }

      if (data.action?.suggestTicket) {
        setMsgs((p) => [
          ...p,
          {
            role: "bot",
            text: "Looks like a technical issue. Type: ‘create a ticket about <issue>’.",
          },
        ]);
      }
    } catch {
      setMsgs((prev) => [
        ...prev,
        { role: "bot", text: "⚠️ Server error. Try again." },
      ]);
    }
  };

  /* FILE UPLOAD */
  const uploadDoc = async (file) => {
    const form = new FormData();
    form.append("file", file);

    setMsgs((p) => [...p, { role: "user", text: `Uploaded: ${file.name}` }]);
    setMsgs((p) => [...p, { role: "bot", text: "" }]);

    try {
      const { data } = await axios.post(`${API}/upload`, form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      typeReply(data.reply);
      speakText(data.reply);
    } catch {
      setMsgs((p) => [
        ...p,
        { role: "bot", text: "Could not analyze the document." },
      ]);
    }
  };

  /* 🎤 LIVE LISTENING MODE (Continuous Speech Recognition) */
  const toggleLiveListening = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return alert("Speech Recognition not supported.");

    if (!liveListen) {
      recogRef.current = new SR();
      recogRef.current.continuous = true;
      recogRef.current.interimResults = false;
      recogRef.current.lang = "en-US";

      recogRef.current.onresult = (e) => {
        const text = e.results[e.resultIndex][0].transcript;
        setInput(text);
      };

      recogRef.current.start();
      setLiveListen(true);
    } else {
      recogRef.current.stop();
      setLiveListen(false);
    }
  };

  /* Reset Chat */
  const resetChat = async () => {
    await axios.post(`${API}/reset`, { sessionId: sessionId.current });
    window.speechSynthesis.cancel();
    setMsgs([{ role: "bot", text: "Chat reset. How can I help now?" }]);
  };

  /* Quick buttons */
  const quickBtns = [
    { label: "Resume Bullets", text: "Generate strong resume bullet points." },
    { label: "HR Email", text: "Write an email to HR about application status." },
    { label: "Company Prep", text: "How do I prepare for Infosys interview?" },
    { label: "Job Reco", text: "Suggest job roles for Java + SQL student." },
    { label: "Roadmap", text: "Create a roadmap to become a full-stack developer." },
    { label: "Doc Check", text: "Check my resume for errors." },
    { label: "Motivate", text: "I am stressed about placements." },
    { label: "Stats", text: "Show placement statistics for this month." },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="w-96 h-[600px] bg-white shadow-2xl rounded-2xl border overflow-hidden flex flex-col">

          {/* HEADER */}
          <div className="px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-between">
            <span className="font-semibold">Placement Assistant</span>
            <div className="flex items-center gap-2">
              <button onClick={toggleTTS}>{ttsOn ? "🔊" : "🔇"}</button>
              <button onClick={toggleLiveListening}>
                {liveListen ? "🛑" : "🎤"}
              </button>
              <button onClick={pauseSpeech}>⏸</button>
              <button onClick={resumeSpeech}>▶️</button>
              <button onClick={resetChat}>♻️</button>
              <button onClick={() => setOpen(false)}>✖</button>
            </div>
          </div>

          {/* 🔉 Voice Controls */}
          <div className="p-2 border-b bg-gray-50 flex flex-col gap-2">
            {/* Speed Slider */}
            <label className="text-xs font-medium">Voice Speed: {speechRate}x</label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={speechRate}
              onChange={(e) => setSpeechRate(Number(e.target.value))}
            />

            {/* Voice Selector */}
            <select
              className="text-sm border rounded p-1"
              onChange={(e) => setSelectedVoice(voices[e.target.value])}
            >
              {voices.map((v, i) => (
                <option key={i} value={i}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>

          {/* QUICK BUTTONS */}
          <div className="p-3 grid grid-cols-4 gap-2 border-b">
            {quickBtns.map((q, i) => (
              <button
                key={i}
                onClick={() => send(q.text)}
                className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-lg"
              >
                {q.label}
              </button>
            ))}
          </div>

          {/* CHAT MESSAGES */}
          <div ref={listRef} className="flex-1 overflow-auto p-3 space-y-2">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-3 py-2 rounded-xl whitespace-pre-wrap ${
                  m.role === "bot"
                    ? "bg-purple-50 text-gray-800"
                    : "bg-indigo-600 text-white ml-auto"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* INPUT BAR */}
          <div className="p-3 border-t flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              className="flex-1 border rounded-xl px-3 py-2"
              placeholder="Type your message…"
            />
            <button
              onClick={() => send(input)}
              className="px-3 py-2 bg-indigo-600 text-white rounded-xl"
            >
              Send
            </button>

            <input
              type="file"
              ref={fileRef}
              className="hidden"
              accept=".pdf,.docx"
              onChange={(e) => uploadDoc(e.target.files[0])}
            />
            <button
              onClick={() => fileRef.current.click()}
              className="px-3 py-2 border rounded-xl"
            >
              📎
            </button>
          </div>

        </div>
      )}

      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="px-4 py-3 rounded-full shadow-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
        >
          Ask Assistant 💬
        </button>
      )}
    </div>
  );
}
