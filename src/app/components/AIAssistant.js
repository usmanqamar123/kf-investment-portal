
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bot,
  X,
  Send,
  Sparkles,
  Building2,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";

import { formatMoney } from "@/app/lib/properties";
import { useProperties } from "@/app/lib/propertyStore";

const suggestions = [
  "Show me industrial properties",
  "Find investments with yield above 6%",
  "Show properties under  £50 million",
  "Find properties in London",
];

export default function AIAssistant() {
  // Get the latest property inventory from the shared property store.
  const properties = useProperties();

  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
text: "Hello! I'm your Knight Frank Investment Assistant. I can help you explore investment opportunities, discover properties across different regions and asset classes, compare available opportunities, and find investments that match your criteria. What type of investment are you looking for?",    },
  ]);

  async function sendMessage(text = message) {
    const question = text.trim();

    if (!question || isLoading) return;

    // Include the current question in the conversation history.
    const conversationHistory = [
      ...messages,
      { role: "user", text: question },
    ].slice(-10);

    setMessages((previous) => [
      ...previous,
      { role: "user", text: question },
    ]);

    setMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          history: conversationHistory,

          // Send the latest Admin/Portal property inventory.
          properties,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Something went wrong. Please try again."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.answer,
          results: data.properties || [],
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text:
            error.message ||
            "I'm unable to connect right now. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function clearConversation() {
    if (isLoading) return;

    setMessages([
      {
        role: "assistant",
        text: "Hello again! What kind of investment opportunity are you looking for?",
      },
    ]);
  }

  return (
    <>
      {/* Floating assistant button and invitation popup */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-[1000] flex flex-col items-end gap-3">
          <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-lg">
            <p className="text-sm font-semibold text-gray-800">
              How can I help you?
            </p>

            <p className="mt-0.5 text-xs text-gray-500">
              Explore investment opportunities
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#d0103a] text-white shadow-xl transition hover:bg-[#9b1632]"
            aria-label="Open Investment Assistant"
          >
            <Bot size={26} />
          </button>
        </div>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-5 right-5 z-[1000] flex h-[min(650px,85vh)] w-[min(420px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between bg-[#1c1c1c] px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                <Sparkles size={20} />
              </div>

              <div>
                <h3 className="font-semibold text-white!">
                  Investment Assistant
                </h3>

                <p className="text-xs text-gray-300">
                  Property search assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={clearConversation}
                disabled={isLoading}
                title="Clear conversation"
                className="text-gray-300 transition hover:text-white disabled:opacity-40"
              >
                <RotateCcw size={18} />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="text-gray-300 transition hover:text-white"
              >
                <X size={22} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${
                  item.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-xl px-4 py-3 text-sm ${
                    item.role === "user"
                      ? "bg-[#d0103a] text-white"
                      : "border border-gray-200 bg-white text-gray-800"
                  }`}
                >
                  <p className="whitespace-pre-wrap leading-6">
                    {item.text}
                  </p>

                  {/* Property results */}
                  {item.results?.length > 0 && (
                    <div className="mt-3 space-y-3">
                      {item.results.map((property) => (
                        <div
                          key={property.id}
                          className="rounded-lg border border-gray-200 p-3"
                        >
                          <div className="mb-2 flex items-center gap-2 text-xs text-gray-500">
                            <Building2 size={14} />
                            {property.assetClass}
                          </div>

                          <h4 className="font-semibold text-gray-900">
                            {property.name}
                          </h4>

                          <p className="mt-1 text-xs text-gray-500">
                            {property.city}, {property.country}
                          </p>

                          <div className="mt-3 grid grid-cols-2 gap-2">
                            <div>
                              <p className="text-xs text-gray-500">
                                Price (USD)
                              </p>

                              <p className="font-semibold text-gray-900">
                                {formatMoney(property.price)}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-gray-500">
                                Net yield
                              </p>

                              <p className="font-semibold text-green-700">
                                {property.yield}%
                              </p>
                            </div>
                          </div>

                          <Link
                            href={`/portal/properties/${property.id}`}
                            onClick={() => setIsOpen(false)}
                            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-900 transition hover:bg-gray-200"
                          >
                            View Property
                            <ArrowUpRight size={14} />
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-500">
                  <span className="animate-pulse">
                    AI Assistant is thinking...
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Suggestions */}
          {messages.length === 1 && (
            <div className="border-t border-gray-200 bg-white px-4 pt-3">
              <p className="mb-2 text-xs font-semibold text-gray-500">
                SUGGESTED QUESTIONS
              </p>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={isLoading}
                    onClick={() => sendMessage(suggestion)}
                    className="rounded-full border border-gray-200 px-3 py-2 text-xs text-gray-700 transition hover:border-[#d0103a] hover:text-[#d0103a] disabled:opacity-40"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-gray-200 bg-white p-3"
          >
            <input
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask about investments..."
              disabled={isLoading}
              className="min-w-0 flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#d0103a] disabled:bg-gray-100"
            />

            <button
              type="submit"
              disabled={!message.trim() || isLoading}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#d0103a] text-white transition hover:bg-[#9b1632] disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>

          <div className="bg-white px-3 pb-2 text-center text-[10px] text-gray-400">
            AI powered property search assistant
          </div>
        </div>
      )}
    </>
  );
}
