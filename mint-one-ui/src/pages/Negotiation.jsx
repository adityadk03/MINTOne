import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"

function Negotiation() {
  const navigate = useNavigate()

  const [messages, setMessages] = useState([
    {
      type: "ai",
      text: "Hi 👋 Select a product and tell me the negotiation issue. I’ll use your company data to suggest the smartest move.",
      insights: [],
    },
  ])

  const [product, setProduct] = useState("")
  const [products, setProducts] = useState([])

  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  const [statusText, setStatusText] = useState("AI Ready")
  const [statusColor, setStatusColor] = useState("#F4C430")

  const quickPrompts = [
    "Distributor asking 12% discount",
    "Competitor reduced price suddenly",
    "Customer wants bulk discount",
    "Retailer delaying payment",
    "Need better negotiation strategy",
  ]

  useEffect(() => {
    fetchProducts()
  }, [])

  useEffect(() => {
    if (loading) {
      setStatusText("Analyzing...")
      setStatusColor("#60A5FA")
    }
  }, [loading])

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/products")
      const data = await res.json()

      if (Array.isArray(data)) {
        const names = [
          ...new Set(
            data
              .map(
                (item) =>
                  `${item.product_name} (${item.variant})`
              )
              .filter(Boolean)
          ),
        ]

        setProducts(names)

        if (names.length > 0) {
          setProduct(names[0])
        }
      }
    } catch (error) {
      console.error(error)
    }
  }

  const handleSend = async (customText = null) => {
    const finalInput = customText || input

    if (!finalInput.trim()) return
    if (!product) return

    const userMessage = {
      type: "user",
      text: `Product: ${product}\n${finalInput}`,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const parts = product.split("(")

      const cleanName = parts[0].trim()

      const cleanVariant = parts[1]
        ? parts[1].replace(")", "").trim()
        : ""

      const res = await fetch("http://127.0.0.1:5000/negotiate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_name: cleanName,
          variant: cleanVariant,
          query: finalInput,
        }),
      })

      const data = await res.json()

      const aiMessage = {
        type: "ai",
        text: data.reply || "No response from AI",
        insights: data.insights_used || [],
      }

      setMessages((prev) => [...prev, aiMessage])

      setStatusText("Strategy Built")
      setStatusColor("#22C55E")

      setTimeout(() => {
        setStatusText("AI Ready")
        setStatusColor("#F4C430")
      }, 2200)
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: "❌ Error connecting to AI backend",
          insights: [],
        },
      ])

      setStatusText("Offline")
      setStatusColor("#EF4444")

      setTimeout(() => {
        setStatusText("AI Ready")
        setStatusColor("#F4C430")
      }, 2200)
    }

    setLoading(false)
  }

  const generateEmail = async () => {
    if (!product) return

    const latestAi = [...messages]
      .reverse()
      .find(
        (msg) =>
          msg.type === "ai" &&
          !msg.text.includes("Hi 👋")
      )

    if (!latestAi) return

    setLoading(true)

    try {
      const res = await fetch("http://127.0.0.1:5000/write-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          context: latestAi.text,
          product_name: product,
        }),
      })

      const data = await res.json()

      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: data.reply || "Unable to generate email.",
          insights: [],
        },
      ])

      setStatusText("Email Drafted")
      setStatusColor("#22C55E")

      setTimeout(() => {
        setStatusText("AI Ready")
        setStatusColor("#F4C430")
      }, 2200)
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: "❌ Could not generate email",
          insights: [],
        },
      ])
    }

    setLoading(false)
  }

  const renderAiMessage = (text) => {
    const lines = text.split("\n").filter((line) => line.trim() !== "")

    return lines.map((line, index) => {
      const clean = line.trim()

      if (
        clean.startsWith("Situation Analysis:") ||
        clean.startsWith("Leverage / Hidden Dynamics:") ||
        clean.startsWith("Best Strategy:") ||
        clean.startsWith("What To Say:") ||
        clean.startsWith("Draft Email:") ||
        clean.startsWith("Risks:") ||
        clean.startsWith("Final Verdict:") ||
        clean.startsWith("Subject:")
      ) {
        return (
          <div
            key={index}
            className="mt-4 mb-2 text-[#F4C430] font-bold text-lg"
          >
            {clean}
          </div>
        )
      }

      if (clean.startsWith("-")) {
        return (
          <div
            key={index}
            className="ml-3 mb-2 text-[#F8F4E8] leading-7"
          >
            • {clean.replace("-", "").trim()}
          </div>
        )
      }

      return (
        <div
          key={index}
          className="mb-2 text-[#F8F4E8] leading-7 whitespace-pre-wrap"
        >
          {clean}
        </div>
      )
    })
  }

  return (
    <div
      className="h-screen text-white p-8 md:p-10 flex flex-col relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg,#173510 0%, #214915 42%, #10240B 100%)",
      }}
    >
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "6%",
            width: "320px",
            height: "320px",
            borderRadius: "50%",
            background: "rgba(244,196,48,0.08)",
            filter: "blur(90px)",
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: "8%",
            right: "6%",
            width: "420px",
            height: "420px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            filter: "blur(120px)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col h-full">
        {/* Header */}
        <div className="sticky top-0 z-30 pb-4 backdrop-blur-md">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <Button
                onClick={() => navigate("/platform")}
                className="bg-white/10 border border-white/20 text-[#F8F4E8] hover:bg-white/20 rounded-xl px-4 py-2"
              >
                ← Back
              </Button>

              <h1 className="text-4xl font-bold text-[#F8F4E8]">
                Negotiation Assistant{" "}
                <span className="text-[#F4C430]">🤝</span>
              </h1>
            </div>

            <motion.div
              animate={
                loading
                  ? { scale: [1, 1.05, 1] }
                  : { scale: 1 }
              }
              transition={{
                duration: 1,
                repeat: loading ? Infinity : 0,
              }}
              className="px-4 py-2 rounded-full text-black font-semibold shadow-lg"
              style={{
                background: statusColor,
              }}
            >
              {statusText}
            </motion.div>
          </div>

          <div className="mb-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F4C430]/30 bg-white/5 text-[#F8F4E8] text-sm">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            RAG ACTIVE • Product Intelligence Loaded
          </div>

          {/* Product Selector */}
          <div className="mb-4">
            <select
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="w-full md:w-[380px] px-4 py-3 rounded-xl bg-white/5 border border-[#F4C430]/25 text-[#F8F4E8] outline-none"
            >
              {products.map((item, i) => (
                <option
                  key={i}
                  value={item}
                  className="text-black"
                >
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Quick Prompt Bar */}
          <div className="flex flex-wrap gap-2 mb-1">
            {quickPrompts.map((item, i) => (
              <button
                key={i}
                onClick={() => handleSend(item)}
                className="px-4 py-2 rounded-full text-sm border border-[#F4C430]/30 bg-white/5 text-[#F8F4E8] hover:bg-[#F4C430] hover:text-black transition"
              >
                {item}
              </button>
            ))}

            <button
              onClick={generateEmail}
              className="px-4 py-2 rounded-full text-sm bg-[#F4C430] text-black font-semibold hover:bg-[#FFD95A] transition"
            >
              ✉ Write Email for Same
            </button>
          </div>
        </div>

        {/* Chat */}
        <div
          className="flex-1 min-h-0 overflow-y-auto mb-5 rounded-3xl p-5 border"
          style={{
            background: "rgba(255,255,255,0.04)",
            borderColor: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(18px)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
          }}
        >
          <div className="space-y-5">
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className={`flex ${
                  msg.type === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div className="max-w-3xl">
                  <div
                    className={`px-5 py-4 rounded-2xl whitespace-pre-wrap ${
                      msg.type === "user"
                        ? "text-white"
                        : "text-[#F8F4E8]"
                    }`}
                    style={{
                      background:
                        msg.type === "user"
                          ? "linear-gradient(135deg,#2D6A4F,#1B4332)"
                          : "rgba(255,255,255,0.06)",
                      border:
                        msg.type === "ai"
                          ? "1px solid rgba(244,196,48,0.12)"
                          : "none",
                    }}
                  >
                    {msg.type === "ai"
                      ? renderAiMessage(msg.text)
                      : msg.text}
                  </div>

                  {msg.type === "ai" &&
                    msg.insights &&
                    msg.insights.length > 0 && (
                      <div
                        className="mt-3 px-4 py-4 rounded-2xl border"
                        style={{
                          background: "rgba(244,196,48,0.06)",
                          borderColor:
                            "rgba(244,196,48,0.18)",
                        }}
                      >
                        <div className="text-[#F4C430] font-semibold mb-2">
                          📊 Internal Insights Used
                        </div>

                        <div className="space-y-2 text-sm text-[#F8F4E8]">
                          {msg.insights.map((item, i) => (
                            <div key={i}>
                              • {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                </div>
              </motion.div>
            ))}

            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div
                  className="px-5 py-4 rounded-2xl text-[#60A5FA]"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border:
                      "1px solid rgba(96,165,250,0.18)",
                  }}
                >
                  🤖 Analyzing strategy...
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Input */}
        <div
          className="flex gap-3 p-3 rounded-2xl border"
          style={{
            background: "rgba(255,255,255,0.04)",
            borderColor: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(16px)",
          }}
        >
          <Input
            placeholder="Describe the issue (discount, threat, pricing pressure...)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && handleSend()
            }
            className="bg-transparent border-white/10 text-[#F8F4E8] placeholder:text-[#F8F4E8]/40"
          />

          <Button
            onClick={() => handleSend()}
            className="bg-[#F4C430] hover:bg-[#FFD95A] text-black font-semibold px-6"
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Negotiation