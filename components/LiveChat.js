"use client";

import { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid"; // npm install uuid

export default function LiveChat() {
   const [isOpen, setIsOpen] = useState(false);
   const [sessionId, setSessionId] = useState(null);
   const [messages, setMessages] = useState([]);
   const [inputText, setInputText] = useState("");
   const messagesEndRef = useRef(null);

   // চ্যাট ওপেন করার লজিক
   const openChat = () => {
      if (!sessionId) {
         setSessionId(uuidv4()); // নতুন সেশন তৈরি
      }
      setIsOpen(true);
   };

   // চ্যাট ক্লোজ ও হিস্ট্রি ডিলিট করার লজিক
   const closeChat = async () => {
      setIsOpen(false);
      if (sessionId) {
         await fetch(`/api/chat?sessionId=${sessionId}`, { method: "DELETE" });
         setSessionId(null);
         setMessages([]);
      }
   };

   // মেসেজ ফেচ করা (Polling for Real-time feel)
   useEffect(() => {
      let interval;
      if (isOpen && sessionId) {
         interval = setInterval(async () => {
            const res = await fetch(`/api/chat?sessionId=${sessionId}`);
            const data = await res.json();
            if (data.success) {
               setMessages(data.messages);
            }
         }, 3000); // প্রতি ৩ সেকেন্ডে চেক করবে অ্যাডমিন রিপ্লাই দিল কি না
      }
      return () => clearInterval(interval);
   }, [isOpen, sessionId]);

   // অটো স্ক্রল ডাউন
   useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
   }, [messages]);

   // মেসেজ সেন্ড করা
   const sendMessage = async (e) => {
      e.preventDefault();
      if (!inputText.trim()) return;

      const newMsg = { sender: "user", text: inputText };
      setMessages((prev) => [...prev, newMsg]); // UI তে সাথে সাথে দেখানো
      setInputText("");

      await fetch("/api/chat", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ sessionId, text: newMsg.text })
      });
   };

   return (
      <div className="fixed bottom-6 right-6 z-50">
         {/* Floating Button */}
         {!isOpen && (
            <button
               onClick={openChat}
               className="bg-blue-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-transform hover:scale-105"
            >
               💬 Live Chat
            </button>
         )}

         {/* Chat Popup Window */}
         {isOpen && (
            <div className="w-80 h-96 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4">
               {/* Header */}
               <div className="bg-blue-600 text-white px-4 py-3 flex justify-between items-center">
                  <h3 className="font-bold">Live Support</h3>
                  <button
                     onClick={closeChat}
                     className="text-white hover:text-red-300 font-bold"
                  >
                     ✕
                  </button>
               </div>

               {/* Messages Area */}
               <div className="flex-1 p-4 overflow-y-auto bg-gray-50 dark:bg-gray-800 space-y-3">
                  {messages.length === 0 ? (
                     <p className="text-center text-sm text-gray-400 mt-10">
                        Hello! How can we help you today?
                     </p>
                  ) : (
                     messages.map((msg, idx) => (
                        <div
                           key={idx}
                           className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                        >
                           <span
                              className={`px-3 py-2 rounded-lg text-sm max-w-[80%] ${
                                 msg.sender === "user"
                                    ? "bg-blue-600 text-white rounded-br-none"
                                    : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-none"
                              }`}
                           >
                              {msg.text}
                           </span>
                        </div>
                     ))
                  )}
                  <div ref={messagesEndRef} />
               </div>

               {/* Input Area */}
               <form
                  onSubmit={sendMessage}
                  className="p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex gap-2"
               >
                  <input
                     type="text"
                     value={inputText}
                     onChange={(e) => setInputText(e.target.value)}
                     placeholder="Type a message..."
                     className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-800 border-none rounded-md outline-none text-sm focus:ring-1 focus:ring-blue-500"
                  />
                  <button
                     type="submit"
                     className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-blue-700"
                  >
                     Send
                  </button>
               </form>
            </div>
         )}
      </div>
   );
}
