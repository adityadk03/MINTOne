import { motion, AnimatePresence } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { useRef, useState, useEffect } from "react"

function Dashboard() {
  const navigate = useNavigate()
  const containerRef = useRef(null)

  const section1Ref = useRef(null)
  const section2Ref = useRef(null)
  const section3Ref = useRef(null)
  const section4Ref = useRef(null)

  const [active, setActive] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredMenu, setHoveredMenu] = useState(null)

  const pricingTexts = [
    "Optimizes margins intelligently",
    "Predicts demand movement",
    "Builds stronger pricing confidence",
  ]

  const negoTexts = [
    "Closes deals smarter",
    "Handles tough objections",
    "Maximizes win probability",
  ]

  const insightTexts = [
    "Track business metrics",
    "Visualize growth instantly",
    "Make data-driven decisions",
  ]

  const productTexts = [
  "Create reusable SKUs",
  "Manage variants efficiently",
  "Power all AI modules",
  ]

  const [i1, setI1] = useState(0)
  const [i2, setI2] = useState(0)
  const [i3, setI3] = useState(0)
  const [i4, setI4] = useState(0)

  useEffect(() => {
    const t1 = setInterval(() => setI1((p) => (p + 1) % pricingTexts.length), 2600)
    const t2 = setInterval(() => setI2((p) => (p + 1) % negoTexts.length), 2700)
    const t3 = setInterval(() => setI3((p) => (p + 1) % insightTexts.length), 2800)
    const t4 = setInterval(() => setI4((p) => (p + 1) % productTexts.length), 2900)

    return () => {
      clearInterval(t1)
      clearInterval(t2)
      clearInterval(t3)
      clearInterval(t4)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const pos = containerRef.current.scrollTop
      const h = window.innerHeight

      if (pos < h * 0.8) setActive(0)
      else if (pos < h * 1.8) setActive(1)
      else setActive(2)
    }

    const el = containerRef.current
    el.addEventListener("scroll", handleScroll)

    return () => el.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" })
  }

  const menuItems = [
    { name: "Pricing History", route: "/pricing-history" },
    { name: "Negotiation Deals", route: "/negotiation-history" },
    { name: "Manage Products", route: "/manage-products" },
  ]

  const cardStyle = {
    width: "min(72vw, 920px)",
    minHeight: "390px",
    borderRadius: "34px",
    padding: "52px",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(18px)",
    border: "1px solid rgba(248,244,232,0.12)",
    boxShadow: "0 30px 80px rgba(0,0,0,0.28)",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  }

  const AnimatedText = ({ index, text }) => (
    <div
      style={{
        height: "32px",
        overflow: "hidden",
        position: "relative",
        marginTop: "4px",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{
            duration: 0.38,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
          }}
        >
          <p
            className="text-xl text-white/85"
            style={{
              margin: 0,
              lineHeight: "1.2",
              whiteSpace: "nowrap",
            }}
          >
            {text}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  )

  return (
    <div
      ref={containerRef}
      className="h-screen overflow-y-scroll snap-y snap-mandatory text-white relative"
      style={{
        background:
          "linear-gradient(180deg,#2A5E1A 0%, #214915 40%, #173510 72%, #10240B 100%)",
        scrollBehavior: "smooth",
      }}
    >
      {/* BACKGROUND BLOBS */}
      <motion.div
        animate={{ x: [0, 70, -20, 0], y: [0, -50, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity }}
        style={{
          position: "fixed",
          top: "8%",
          left: "5%",
          width: "340px",
          height: "340px",
          borderRadius: "50%",
          background: "rgba(244,196,48,0.08)",
          filter: "blur(70px)",
        }}
      />

      <motion.div
        animate={{ x: [0, -70, 30, 0], y: [0, 40, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity }}
        style={{
          position: "fixed",
          bottom: "10%",
          right: "5%",
          width: "380px",
          height: "380px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.05)",
          filter: "blur(80px)",
        }}
      />

      {/* TOP LEFT */}
      <div className="fixed top-5 left-6 z-50 flex flex-col gap-2">
        <h1 className="text-2xl font-bold">
          <span style={{ color: "#F8F4E8" }}>Mint</span>
          <span style={{ color: "#F4C430" }}>One</span>
        </h1>

        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 rounded-full text-sm border border-white/25 bg-white/5 hover:bg-white/10 transition"
        >
          Home
        </button>
      </div>

      {/* TOP RIGHT */}
      <div
        className="fixed top-5 right-6 z-50"
        onMouseEnter={() => setMenuOpen(true)}
        onMouseLeave={() => {
          setMenuOpen(false)
          setHoveredMenu(null)
        }}
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          style={{
            padding: "14px 24px",
            borderRadius: "999px",
            background: "#F4C430",
            color: "#111",
            fontWeight: "800",
            cursor: "pointer",
            boxShadow: "0 12px 28px rgba(244,196,48,0.25)",
          }}
        >
          Mint Control
        </motion.div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              marginTop: "12px",
              width: "260px",
              borderRadius: "24px",
              padding: "12px",
              background: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.10)",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {menuItems.map((item, i) => {
              const activeHover = hoveredMenu === i

              return (
                <motion.button
                  key={i}
                  whileHover={{
                    scale: 1.06,
                    x: 6,
                    boxShadow: "0 0 28px rgba(244,196,48,0.55)",
                  }}
                  transition={{ duration: 0.22 }}
                  onHoverStart={() => setHoveredMenu(i)}
                  onHoverEnd={() => setHoveredMenu(null)}
                  onClick={() => navigate(item.route)}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "18px",
                    border: activeHover
                      ? "1px solid rgba(244,196,48,0.65)"
                      : "1px solid rgba(255,255,255,0.05)",
                    background: activeHover
                      ? "linear-gradient(135deg,#F4C430,#FFD95A)"
                      : "rgba(255,255,255,0.06)",
                    color: activeHover ? "#111" : "#F8F4E8",
                    fontWeight: "700",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  {item.name}
                </motion.button>
              )
            })}
          </motion.div>
        )}
      </div>

      {/* SIDE DOTS */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
        {[section1Ref, section2Ref, section3Ref, section4Ref].map((ref, idx) => (
          <button
            key={idx}
            onClick={() => scrollTo(ref)}
            style={{
              width: active === idx ? "14px" : "10px",
              height: active === idx ? "14px" : "10px",
              borderRadius: "50%",
              border: "none",
              background:
                active === idx ? "#F4C430" : "rgba(255,255,255,0.25)",
              cursor: "pointer",
            }}
          />
        ))}
      </div>

      {/* SECTION 1 */}
      <section ref={section1Ref} className="snap-start h-screen flex items-center justify-center">
        <motion.div
          whileHover={{ y: -10, scale: 1.015 }}
          whileTap={{ scale: 0.99 }}
          style={cardStyle}
          onClick={() => navigate("/pricing")}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              inset: "12px",
              borderRadius: "28px",
              border: "1px solid rgba(244,196,48,0.22)",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: "34px",
              right: "42px",
              display: "flex",
              alignItems: "end",
              gap: "10px",
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              style={{
                fontSize: "56px",
                fontWeight: "800",
                color: "#F4C430",
              }}
            >
              ₹
            </motion.div>

            {[38, 55, 72].map((h, i) => (
              <motion.div
                key={i}
                animate={{ height: [h - 10, h, h - 6] }}
                transition={{ duration: 2 + i * 0.4, repeat: Infinity }}
                style={{
                  width: "14px",
                  height: `${h}px`,
                  borderRadius: "8px",
                  background: "#F4C430",
                  opacity: 0.72,
                }}
              />
            ))}
          </div>

          <h1 className="text-6xl font-bold mb-5" style={{ color: "#F4C430" }}>
            AI Pricing Engine
          </h1>

          <AnimatedText index={i1} text={pricingTexts[i1]} />
        </motion.div>
      </section>

      {/* SECTION 2 */}
      <section ref={section2Ref} className="snap-start h-screen flex items-center justify-center">
        <motion.div
          whileHover={{ y: -10, scale: 1.015 }}
          whileTap={{ scale: 0.99 }}
          style={cardStyle}
          onClick={() => navigate("/negotiation")}
        >
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              inset: "12px",
              borderRadius: "28px",
              border: "1px solid rgba(244,196,48,0.22)",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: "46px",
              right: "54px",
              width: "170px",
              height: "70px",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 22,
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                background: "#F4C430",
              }}
            />

            <div
              style={{
                position: "absolute",
                right: 0,
                top: 22,
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                background: "#F4C430",
              }}
            />

            <div
              style={{
                position: "absolute",
                left: 18,
                right: 18,
                top: 30,
                height: "3px",
                background: "rgba(244,196,48,0.25)",
              }}
            />

            <motion.div
              animate={{ left: [18, 145, 18] }}
              transition={{ duration: 2.8, repeat: Infinity }}
              style={{
                position: "absolute",
                top: 26,
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#F4C430",
                boxShadow: "0 0 14px #F4C430",
              }}
            />
          </div>

          <h1 className="text-6xl font-bold mb-5" style={{ color: "#F4C430" }}>
            Negotiation Assistant
          </h1>

          <AnimatedText index={i2} text={negoTexts[i2]} />
        </motion.div>
      </section>

      {/* SECTION 3 */}
      <section
        ref={section3Ref}
        className="snap-start h-screen flex items-center justify-center"
      >
        <motion.div
          whileHover={{ y: -10, scale: 1.015 }}
          whileTap={{ scale: 0.99 }}
          style={cardStyle}
          onClick={() => navigate("/insights")}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              inset: "12px",
              borderRadius: "28px",
              border: "1px solid rgba(244,196,48,0.22)",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: "34px",
              right: "26px",
              width: "220px",
              height: "110px",
            }}
          >
            <svg width="220" height="110" viewBox="0 0 220 110">
              <motion.path
                fill="transparent"
                stroke="#F4C430"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={{
                  d: [
                    "M0 82 L32 56 L58 92 L92 40 L122 64 L154 26 L184 70 L206 18",
                    "M0 74 L32 88 L58 52 L92 72 L122 42 L154 58 L184 34 L206 16",
                    "M0 82 L32 56 L58 92 L92 40 L122 64 L154 26 L184 70 L206 18",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </svg>
          </div>

          <h1
            className="text-6xl font-bold mb-5"
            style={{ color: "#F4C430" }}
          >
            Insights Dashboard
          </h1>

          <AnimatedText index={i3} text={insightTexts[i3]} />
        </motion.div>
      </section>

      {/* SECTION 4 */}
      <section
        ref={section4Ref}
        className="snap-start h-screen flex items-center justify-center"
      >
        <motion.div
          whileHover={{ y: -10, scale: 1.015 }}
          whileTap={{ scale: 0.99 }}
          style={cardStyle}
          onClick={() => navigate("/manage-products")}
        >
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              inset: "12px",
              borderRadius: "28px",
              border: "1px solid rgba(244,196,48,0.22)",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: "34px",
              right: "34px",
              display: "grid",
              gridTemplateColumns: "repeat(2, 28px)",
              gap: "10px",
            }}
          >
            {[1, 2, 3, 4].map((box, idx) => (
              <motion.div
                key={idx}
                animate={{
                  y: [0, -6, 0],
                  opacity: [0.65, 1, 0.65],
                }}
                transition={{
                  duration: 1.8 + idx * 0.2,
                  repeat: Infinity,
                }}
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "8px",
                  background: "#F4C430",
                }}
              />
            ))}
          </div>

          <h1
            className="text-6xl font-bold mb-5"
            style={{ color: "#F4C430" }}
          >
            Manage Products
          </h1>

          <AnimatedText index={i4} text={productTexts[i4]} />
        </motion.div>
      </section>
    </div>
  )
}

export default Dashboard