import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"

import Dashboard from "./pages/Dashboard"
import Pricing from "./pages/Pricing"
import Negotiation from "./pages/Negotiation"
import Insights from "./pages/Insights"
import ManageProducts from "./pages/ManageProducts"

import PricingHistory from "./pages/PricingHistory"
import NegotiationHistory from "./pages/NegotiationHistory"

import mintLogo from "./assets/MintOneLogo.gif"

function LandingPage() {
  const navigate = useNavigate()

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        overflowX: "hidden",
        background: `
          radial-gradient(circle at top right, rgba(244,196,48,0.12), transparent 24%),
          radial-gradient(circle at left center, rgba(255,255,255,0.05), transparent 18%),
          linear-gradient(180deg,#2A5E1A 0%, #214915 45%, #173510 72%, #10240B 100%)
        `,
        color: "#F8F4E8",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 20px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* GOLD AURAS */}
        <motion.div
          animate={{
            x: [0, 60, -25, 0],
            y: [0, -35, 18, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            top: "6%",
            left: "4%",
            width: "430px",
            height: "430px",
            borderRadius: "50%",
            background: "rgba(244,196,48,0.10)",
            filter: "blur(90px)",
          }}
        />

        <motion.div
          animate={{
            x: [0, -75, 20, 0],
            y: [0, 45, -15, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            bottom: "4%",
            right: "3%",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            background: "rgba(255,215,0,0.08)",
            filter: "blur(110px)",
          }}
        />

        {/* FLOATING PARTICLES */}
        {[...Array(14)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: [0.2, 1, 0.2],
              y: [0, -18, 0],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 2.5 + i * 0.35,
              repeat: Infinity,
            }}
            style={{
              position: "absolute",
              top: `${8 + i * 6}%`,
              left: `${6 + (i * 7) % 90}%`,
              width: "4px",
              height: "4px",
              borderRadius: "50%",
              background: "#F4C430",
              boxShadow: "0 0 12px #F4C430",
            }}
          />
        ))}

        {/* ROTATING GOLD RING */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            width: "250px",
            height: "250px",
            borderRadius: "50%",
            border: "1px solid rgba(244,196,48,0.22)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
          }}
        />

        {/* LOGO */}
        <motion.div
          initial={{ opacity: 0, y: -35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{
            width: "130px",
            height: "130px",
            borderRadius: "30px",
            overflow: "hidden",
            marginBottom: "26px",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(244,196,48,0.08))",
            boxShadow: "0 0 40px rgba(244,196,48,0.16)",
            backdropFilter: "blur(8px)",
            zIndex: 2,
          }}
        >
          <img
            src={mintLogo}
            alt="MintOne"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              mixBlendMode: "screen",
              opacity: 0.96,
            }}
          />
        </motion.div>

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          style={{
            fontSize: "clamp(54px, 9vw, 110px)",
            fontWeight: "900",
            margin: 0,
            lineHeight: 1,
            letterSpacing: "-2px",
            zIndex: 2,
          }}
        >
          <span style={{ color: "#F8F4E8" }}>Mint</span>
          <span style={{ color: "#F4C430" }}>One</span>
        </motion.h1>

        {/* SUBTEXT */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 1 }}
          style={{
            maxWidth: "820px",
            marginTop: "26px",
            fontSize: "1.15rem",
            lineHeight: "1.8",
            color: "rgba(248,244,232,0.88)",
            zIndex: 2,
          }}
        >
          MintOne is an AI-powered business intelligence platform built to
          optimize pricing strategies, improve negotiation outcomes, and unlock
          smarter decisions through intelligent insights.

          
          Powered by Retrieval-Augmented Generation (RAG), MongoDB product intelligence,
          and partial STP implementation, MintOne delivers category-aware strategies
          across Grocery, Electronics, Fashion, and scalable retail sectors.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
          style={{
            display: "flex",
            gap: "18px",
            marginTop: "42px",
            flexWrap: "wrap",
            justifyContent: "center",
            zIndex: 2,
          }}
        >
          <button
            onClick={() => navigate("/platform")}
            style={{
              padding: "16px 34px",
              borderRadius: "999px",
              border: "none",
              cursor: "pointer",
              background: "#F8F4E8",
              color: "#173510",
              fontWeight: "800",
              fontSize: "1rem",
              boxShadow: "0 14px 34px rgba(255,255,255,0.14)",
            }}
          >
            Launch Platform
          </button>

          <button
            onClick={() =>
              document
                .getElementById("features")
                .scrollIntoView({ behavior: "smooth" })
            }
            style={{
              padding: "16px 34px",
              borderRadius: "999px",
              border: "1px solid rgba(248,244,232,0.35)",
              cursor: "pointer",
              background: "transparent",
              color: "#F8F4E8",
              fontWeight: "700",
              fontSize: "1rem",
            }}
          >
            Explore Features
          </button>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        style={{
          padding: "90px 20px 120px",
          maxWidth: "1300px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "3rem",
            marginBottom: "60px",
          }}
        >
          Core Modules
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "24px",
          }}
        >
          {[
            {
              title: "Pricing Engine",
              text: "Generate intelligent pricing ranges using live business inputs.",
            },
            {
              title: "Negotiation Assistant",
              text: "Use product-aware AI negotiation strategies instantly.",
            },
            {
              title: "Insights Dashboard",
              text: "Visualize metrics, profits, and growth trends beautifully.",
            },
            {
              title: "Manage Products",
              text: "Create reusable SKUs, variants, prices and competitor records.",
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8, scale: 1.02 }}
              style={{
                padding: "30px",
                borderRadius: "28px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(248,244,232,0.08)",
                minHeight: "240px",
              }}
            >
              <h3
                style={{
                  fontSize: "1.6rem",
                  color: "#F4C430",
                  marginBottom: "18px",
                }}
              >
                {card.title}
              </h3>

              <p style={{ lineHeight: "1.8" }}>{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/platform" element={<Dashboard />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/negotiation" element={<Negotiation />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/manage-products" element={<ManageProducts />} />
        <Route path="/pricing-history" element={<PricingHistory />} />
        <Route path="/negotiation-history" element={<NegotiationHistory />} />
      </Routes>
    </Router>
  )
}

export default App