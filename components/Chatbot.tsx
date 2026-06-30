"use client";

import { useState, useRef, useEffect } from "react";
import { LuMessageCircleCode } from "react-icons/lu";

import { FiMinimize, FiX } from "react-icons/fi"; // Added new icons
import { MessageCircle, Send } from "lucide-react";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [storeMessage, setStoreMessage] = useState([
    {
      sender: "bot",
      text: "Hi! I'm a helpful chatbot of this Real Estate Website. How can I help you?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatWindowRef = useRef<HTMLDivElement>(null);

  const scrollToButtom = () => {
    chatWindowRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    scrollToButtom();
  }, [storeMessage]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newUserMessage = { sender: "user", text: input };
    setStoreMessage((prev) => [...prev, newUserMessage]);
    setInput("");

    setLoading(true);
    try {
      const request = await fetch("https://real-estate-chatbot-59y6.onrender.com/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      const data = await request.json();

      const botResponse = { sender: "bot", text: data.response };
      setStoreMessage((prev) => [...prev, botResponse]);
    } catch {
      const errorResponse = {
        sender: "bot",
        text: "Sorry, there was a technical issue. Please try again later.",
      };
      setStoreMessage((prev) => [...prev, errorResponse]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Chat button */}
      <div
        className="animate-bounce fixed bottom-6 right-6 bg-blue-600 text-black p-4 rounded-full cursor-pointer shadow-lg hover:bg-indigo-700 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <LuMessageCircleCode size={24} />
      </div>

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 md:w-96 h-[500px] bg-white border border-gray-800 rounded-xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ease-in-out">
          {/* Chat header */}
          <div className="bg-gradient-to-r from-purple-600 via-purple-700 to-pink-600 p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <MessageCircle className="h-5 w-5" />
              </div>

              <h2 className="text-base font-semibold text-white">
                Real Estate Webiste Assistant
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <p className="text-xs text-purple-100">Online now</p>
                </div>
              </h2>
            </div>
            <div className="flex items-center space-x-2">
              <FiMinimize
                size={18}
                className="text-white cursor-pointer hover:text-black"
                onClick={() => setIsOpen(false)}
              />
              <FiX
                size={18}
                className="text-white cursor-pointer hover:text-black"
                onClick={() => setIsOpen(false)}
              />
            </div>
          </div>

          {/* Chat messages area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {storeMessage.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 shadow-sm ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-md shadow-lg"
                      : "bg-white text-gray-800 shadow-slate-800 border border-gray-100  rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-lg p-3 shadow-sm bg-gray-100 text-gray-800">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce100"></div>
                    <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce300"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatWindowRef} />
          </div>

          {/* Input field */}
          <div className="text-black p-4 border-t border-gray-200 flex items-center bg-white">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type your message..."
              className="flex-1 p-3 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={sendMessage}
              className="ml-3 p-3 bg-indigo-600 text-white  rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Send />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;

