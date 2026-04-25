import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { BarChart3, Handshake, TrendingUp, ArrowLeft } from "lucide-react"

function DemoMode() {
  const navigate = useNavigate()

  const cards = [
    {
      title: "Pricing Demo",
      desc: "Launch AI pricing engine with a ready-made business scenario.",
      icon: <TrendingUp size={34} />,
      route: "/pricing?demo=true",
    },
    {
      title: "Negotiation Demo",
      desc: "Try a live negotiation example with smart AI responses.",
      icon: <Handshake size={34} />,
      route: "/negotiation?demo=true",
    },
    {
      title: "Insights Demo",
      desc: "Open analytics dashboard with sample charts and metrics.",
      icon: <BarChart3 size={34} />,
      route: "/insights?demo=true",
    },
  ]

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `
          radial-gradient(circle at top right, rgba(244,196,48,0.10), transparent 22%),
          radial-gradient(circle at left center, rgba(255,255,255,0.05), transparent 18%),
          linear-gradient(180deg,#2A5E1A 0%, #214915 45%, #173510 75%, #10240B 100%)
        `,
        color: "#F8F4E8",
        fontFamily: "Inter, sans-serif",
        padding: "40px 30px",
      }}
    >
      {/* TOP BAR */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "60px",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "52px",
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            Guided <span style={{ color: "#F4C430" }}>Demo</span>
          </h1>

          <p
            style={{
              marginTop: "14px",
              color: "rgba(248,244,232,0.82)",
              fontSize: "1.05rem",
            }}
          >
            Experience each MintOne module instantly with pre-built scenarios.
          </p>
        </div>

        <button
          onClick={() => navigate("/platform")}
          style={{
            padding: "14px 22px",
            borderRadius: "999px",
            border: "none",
            background: "#F4C430",
            color: "#111",
            fontWeight: "700",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 12px 28px rgba(244,196,48,0.22)",
          }}
        >
          <ArrowLeft size={18} />
          Back
        </button>
      </div>

      {/* CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))",
          gap: "26px",
          alignItems: "stretch",
        }}
      >
        {cards.map((card, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.28 }}
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(248,244,232,0.10)",
              borderRadius: "28px",
              padding: "34px 28px",
              backdropFilter: "blur(12px)",
              boxShadow: "0 22px 45px rgba(0,0,0,0.18)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "340px",
            }}
          >
            <div>
              <div
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "20px",
                  background: "rgba(244,196,48,0.12)",
                  color: "#F4C430",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "26px",
                }}
              >
                {card.icon}
              </div>

              <h2
                style={{
                  fontSize: "1.8rem",
                  marginBottom: "16px",
                  color: "#F8F4E8",
                }}
              >
                {card.title}
              </h2>

              <p
                style={{
                  lineHeight: "1.8",
                  color: "rgba(248,244,232,0.78)",
                }}
              >
                {card.desc}
              </p>
            </div>

            <button
              onClick={() => navigate(card.route)}
              style={{
                marginTop: "28px",
                padding: "14px 18px",
                borderRadius: "999px",
                border: "none",
                background: "#F4C430",
                color: "#111",
                fontWeight: "700",
                cursor: "pointer",
                width: "100%",
              }}
            >
              Launch Demo
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default DemoMode