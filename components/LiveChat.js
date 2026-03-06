// "use client";

// import { useEffect, useRef, useState } from "react";
// import { v4 as uuidv4 } from "uuid"; // npm install uuid

// export default function LiveChat() {
//    const [isOpen, setIsOpen] = useState(false);
//    const [sessionId, setSessionId] = useState(null);
//    const [messages, setMessages] = useState([]);
//    const [inputText, setInputText] = useState("");
//    const messagesEndRef = useRef(null);

//    // চ্যাট ওপেন করার লজিক
//    const openChat = () => {
//       if (!sessionId) {
//          setSessionId(uuidv4()); // নতুন সেশন তৈরি
//       }
//       setIsOpen(true);
//    };

//    // চ্যাট ক্লোজ ও হিস্ট্রি ডিলিট করার লজিক
//    const closeChat = async () => {
//       setIsOpen(false);
//       if (sessionId) {
//          await fetch(`/api/chat?sessionId=${sessionId}`, { method: "DELETE" });
//          setSessionId(null);
//          setMessages([]);
//       }
//    };

//    // মেসেজ ফেচ করা (Polling for Real-time feel)
//    useEffect(() => {
//       let interval;
//       if (isOpen && sessionId) {
//          interval = setInterval(async () => {
//             const res = await fetch(`/api/chat?sessionId=${sessionId}`);
//             const data = await res.json();
//             if (data.success) {
//                setMessages(data.messages);
//             }
//          }, 3000); // প্রতি ৩ সেকেন্ডে চেক করবে অ্যাডমিন রিপ্লাই দিল কি না
//       }
//       return () => clearInterval(interval);
//    }, [isOpen, sessionId]);

//    // অটো স্ক্রল ডাউন
//    useEffect(() => {
//       messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//    }, [messages]);

//    // মেসেজ সেন্ড করা
//    const sendMessage = async (e) => {
//       e.preventDefault();
//       if (!inputText.trim()) return;

//       const newMsg = { sender: "user", text: inputText };
//       setMessages((prev) => [...prev, newMsg]); // UI তে সাথে সাথে দেখানো
//       setInputText("");

//       await fetch("/api/chat", {
//          method: "POST",
//          headers: { "Content-Type": "application/json" },
//          body: JSON.stringify({ sessionId, text: newMsg.text })
//       });
//    };

//    return (
//       <div className="fixed bottom-6 right-6 z-50">
//          {/* Floating Button */}
//          {!isOpen && (
//             <button
//                onClick={openChat}
//                className="bg-blue-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-transform hover:scale-105"
//             >
//                💬 Live Chat
//             </button>
//          )}

//          {/* Chat Popup Window */}
//          {isOpen && (
//             <div className="w-80 h-96 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4">
//                {/* Header */}
//                <div className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center">
//                   <h3 className="font-bold">Live Support</h3>
//                   <button
//                      onClick={closeChat}
//                      className="text-white hover:text-red-300 font-bold"
//                   >
//                      ✕
//                   </button>
//                </div>

//                {/* Messages Area */}
//                <div className="flex-1 p-4 overflow-y-auto bg-gray-50 dark:bg-gray-800 space-y-3">
//                   {messages.length === 0 ? (
//                      <p className="text-center text-sm text-gray-400 mt-10">
//                         Hello! How can we help you today?
//                      </p>
//                   ) : (
//                      messages.map((msg, idx) => (
//                         <div
//                            key={idx}
//                            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
//                         >
//                            <span
//                               className={`px-3 py-2 rounded-lg text-sm max-w-[80%] ${
//                                  msg.sender === "user"
//                                     ? "bg-blue-600 text-white rounded-br-none"
//                                     : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-none"
//                               }`}
//                            >
//                               {msg.text}
//                            </span>
//                         </div>
//                      ))
//                   )}
//                   <div ref={messagesEndRef} />
//                </div>

//                {/* Input Area */}
//                <form
//                   onSubmit={sendMessage}
//                   className="p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex gap-2"
//                >
//                   <input
//                      type="text"
//                      value={inputText}
//                      onChange={(e) => setInputText(e.target.value)}
//                      placeholder="Type a message..."
//                      className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-800 border-none rounded-md outline-none text-sm focus:ring-1 focus:ring-blue-500"
//                   />
//                   <button
//                      type="submit"
//                      className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-blue-700"
//                   >
//                      Send
//                   </button>
//                </form>
//             </div>
//          )}
//       </div>
//    );
// }

"use client";

import { getSession, signIn, useSession } from "next-auth/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BsChatLeft } from "react-icons/bs";
import { v4 as uuidv4 } from "uuid";

export default function LiveChat({ avatar }) {
   const [isOpen, setIsOpen] = useState(false);
   const [sessionId, setSessionId] = useState(null);
   const [messages, setMessages] = useState([]);
   const [inputText, setInputText] = useState("");
   const [isOnline, setIsOnline] = useState(true);
   const messagesEndRef = useRef(null);

   const { data: session, status } = useSession();

   useEffect(() => {
      setIsOnline(navigator.onLine);
      const handleOnline = () => setIsOnline(true);
      const handleOffline = () => setIsOnline(false);

      window.addEventListener("online", handleOnline);
      window.addEventListener("offline", handleOffline);

      return () => {
         window.removeEventListener("online", handleOnline);
         window.removeEventListener("offline", handleOffline);
      };
   }, []);

   const openChat = async () => {
      if (status === "unauthenticated") {
         await getSession();
      }

      if (!sessionId) setSessionId(uuidv4());
      setIsOpen(true);
   };

   const closeChat = async () => {
      setIsOpen(false);
      if (sessionId && status === "authenticated") {
         await fetch(`/api/chat?sessionId=${sessionId}`, { method: "DELETE" });
         setSessionId(null);
         setMessages([]);
      }
   };

   useEffect(() => {
      let interval;
      if (isOpen && sessionId && isOnline && status === "authenticated") {
         interval = setInterval(async () => {
            try {
               const res = await fetch(`/api/chat?sessionId=${sessionId}`);
               const data = await res.json();
               if (data.success) {
                  setMessages(data.messages);
               }
            } catch (error) {
               console.error("Failed to fetch messages");
            }
         }, 3000);
      }
      return () => clearInterval(interval);
   }, [isOpen, sessionId, isOnline, status]);

   useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
   }, [messages]);

   const sendMessage = async (e) => {
      e.preventDefault();
      if (!inputText.trim() || !isOnline || status !== "authenticated") return;

      const newMsg = {
         sender: "user",
         text: inputText,
         timestamp: new Date().toISOString()
      };

      setMessages((prev) => [...prev, newMsg]);
      setInputText("");

      try {
         await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sessionId, text: newMsg.text })
         });
      } catch (error) {
         console.error("Message send failed");
      }
   };

   const formatTime = (dateString) => {
      if (!dateString) return "";
      const date = new Date(dateString);
      return date.toLocaleTimeString("en-US", {
         hour: "2-digit",
         minute: "2-digit"
      });
   };

   return (
      <div className="fixed bottom-6 right-6 z-50 font-sans">
         {!isOpen && (
            <button
               onClick={openChat}
               className="bg-blue-600 text-white w-14 h-14 shadow-2xl flex items-center justify-center hover:bg-blue-700 transition-all hover:scale-110 active:scale-95 relative cursor-pointer"
               style={{ borderRadius: "1.5rem 2rem 1.5rem 1rem" }}
            >
               {/* <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
               >
                  <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
               </svg> */}
               <BsChatLeft className="text-2xl" />
               <span
                  className={`absolute top-0 right-0 w-4 h-4 rounded-full border-2 border-white ${isOnline ? "bg-green-500" : "bg-red-500"}`}
               ></span>
            </button>
         )}

         {isOpen && (
            <div className="w-87.5 h-125 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md shadow-2xl flex flex-col overflow-hidden transition-all duration-300 transform scale-100 origin-bottom-right">
               {/* --- Header Area --- */}
               <div className="bg-linear-to-r from-blue-600 to-indigo-600 p-4 flex justify-between items-center shadow-md z-10">
                  <div className="flex items-center gap-3">
                     <div className="relative">
                        <Image
                           height={40}
                           width={40}
                           src="/minhazesiraz.jpg"
                           alt="Minhaz E Siraz"
                           className="w-10 h-10 rounded-full border-2 border-white/50 object-cover"
                        />
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-blue-600 rounded-full"></span>
                     </div>
                     <div>
                        <h3 className="text-white font-semibold text-sm leading-tight">
                           Minhaz E Siraz
                        </h3>
                        <p className="text-blue-100 text-xs">MERN Dev</p>
                     </div>
                  </div>
                  <button
                     onClick={closeChat}
                     className="text-white text-xl hover:text-red-300 cursor-pointer transition-colors"
                  >
                     ✘
                  </button>
               </div>

               {/* --- Network Status Warning --- */}
               {!isOnline && (
                  <div className="bg-red-500 text-white text-xs text-center py-1.5 font-medium flex items-center justify-center gap-2 animate-pulse">
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           strokeWidth={2}
                           d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                     </svg>
                     You are offline. Reconnecting...
                  </div>
               )}

               {/* --- Authentication Guard --- */}
               {status === "loading" ? (
                  <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800/50">
                     <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                     <p className="mt-3 text-sm text-gray-500">Connecting...</p>
                  </div>
               ) : status === "unauthenticated" ? (
                  <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-gray-50 dark:bg-gray-800/50">
                     <div className="w-16 h-16 text-blue-600 rounded-full flex items-center justify-center text-3xl mb-4 shadow-sm">
                        🔒
                     </div>
                     <h4 className="font-semibold text-gray-800 dark:text-gray-100 text-lg mb-2">
                        Sign In Required!
                     </h4>
                     <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                        Sign in or create an account(s) to start chatting with
                        Minhaz E Siraz.
                     </p>
                     <button
                        onClick={() => signIn()}
                        className="px-6 py-2.5 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95 cursor-pointer"
                     >
                        Login | Sign Up
                     </button>
                  </div>
               ) : (
                  <>
                     {/* --- Messages Area (এখানে কাস্টম স্ক্রলবার অ্যাড করা হয়েছে) --- */}
                     <div className="flex-1 p-4 overflow-y-auto bg-gray-50 dark:bg-gray-800/50 space-y-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 dark:[&::-webkit-scrollbar-thumb]:bg-gray-600 [&::-webkit-scrollbar-thumb]:rounded-full">
                        {messages.length === 0 ? (
                           <div className="flex flex-col items-center justify-center h-full text-center space-y-3 opacity-70 mt-10">
                              <div className="w-15 h-15 text-blue-500 flex items-center justify-center text-3xl">
                                 {/* 👋 */}
                                 ᯓ➤
                              </div>
                              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-50">
                                 Hi {session?.user?.name || "there"}! Have a
                                 question? Send a message below.
                              </p>
                           </div>
                        ) : (
                           messages.map((msg, idx) => {
                              const isUser = msg.sender === "user";
                              return (
                                 <div
                                    key={idx}
                                    className={`flex gap-2 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                                 >
                                    <Image
                                       height={32}
                                       width={32}
                                       src={
                                          isUser
                                             ? session?.user?.picture ||
                                               session?.user?.image ||
                                               "/default-avatars.jpg"
                                             : "/minhazesiraz.jpg"
                                       }
                                       alt={isUser ? "User" : "Admin"}
                                       className="w-8 h-8 rounded-full shadow-sm shrink-0 mt-auto object-cover"
                                    />
                                    <div
                                       className={`flex flex-col ${isUser ? "items-end" : "items-start"} max-w-[75%]`}
                                    >
                                       <span className="text-[10px] text-gray-400 mb-1 px-1">
                                          {isUser ? "You" : "Minhaz"}
                                       </span>
                                       <div
                                          className={`px-4 py-2.5 text-sm shadow-sm ${
                                             isUser
                                                ? "bg-blue-600 text-white rounded-2xl rounded-br-sm"
                                                : "bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-gray-600 rounded-2xl rounded-bl-sm"
                                          }`}
                                       >
                                          {msg.text}
                                       </div>
                                       <span className="text-[10px] text-gray-400 mt-1 px-1">
                                          {formatTime(msg.timestamp)}
                                       </span>
                                    </div>
                                 </div>
                              );
                           })
                        )}
                        <div ref={messagesEndRef} />
                     </div>

                     {/* --- Input Area --- */}
                     <form
                        onSubmit={sendMessage}
                        className="p-3 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800"
                     >
                        <div className="relative flex items-center">
                           <input
                              type="text"
                              value={inputText}
                              onChange={(e) => setInputText(e.target.value)}
                              placeholder={
                                 isOnline
                                    ? "Type your message..."
                                    : "Waiting for network..."
                              }
                              disabled={!isOnline}
                              className="w-full pl-4 pr-12 py-3 bg-gray-100 dark:bg-gray-800 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-900 focus:ring-2 focus:ring-blue-500 rounded-md text-sm outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                           />
                           <button
                              type="submit"
                              disabled={!inputText.trim() || !isOnline}
                              className="absolute right-0.5 p-2.25 bg-blue-500 text-white rounded-r-md hover:bg-blue-600 disabled:bg-gray-400 not-disabled:cursor-pointer disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                           >
                              <svg
                                 xmlns="http://www.w3.org/2000/svg"
                                 viewBox="0 0 24 24"
                                 fill="currentColor"
                                 className="w-5 h-5 -ml-0.5 mt-0.5"
                              >
                                 <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                              </svg>
                           </button>
                        </div>
                     </form>
                  </>
               )}
            </div>
         )}
      </div>
   );
}
