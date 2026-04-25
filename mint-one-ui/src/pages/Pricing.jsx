import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"

function Pricing() {
  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [activeCalc, setActiveCalc] = useState(null)

  const [productName, setProductName] = useState("")
  const [variant, setVariant] = useState("")
  const [category, setCategory] = useState("")
  const [tier, setTier] = useState("")

  const [unitCost, setUnitCost] = useState("")
  const [currentPrice, setCurrentPrice] = useState("")
  const [competitorPrice, setCompetitorPrice] = useState("")
  const [expectedLaunchPrice, setExpectedLaunchPrice] = useState("")
  const [demandLevel, setDemandLevel] = useState("")
  const [brandPosition, setBrandPosition] = useState("")
  const [goal, setGoal] = useState("")

  const [typedText, setTypedText] = useState("")

  const handleSubmit = async () => {
    if (
      !productName ||
      !variant ||
      !category ||
      !tier ||
      !unitCost ||
      !currentPrice ||
      !competitorPrice ||
      !expectedLaunchPrice ||
      !demandLevel ||
      !brandPosition ||
      !goal
    ) {
      alert("Please fill all fields")
      return
    }

    setLoading(true)
    setData(null)
    setTypedText("")
    setActiveCalc(null)

    try {
      const res = await fetch("http://127.0.0.1:5000/pricing", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productName,
          variant,
          category,
          tier,
          unitCost,
          currentPrice,
          competitorPrice,
          expectedLaunchPrice,
          demandLevel,
          brandPosition,
          goal,
        }),
      })

      const result = await res.json()
      setData(result)

      let i = 0
      const text = result.explanation || ""

      const interval = setInterval(() => {
        i++
        setTypedText(text.slice(0, i))

        if (i >= text.length) clearInterval(interval)
      }, 12)

    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const getConfidence = () => {
    if (
      !data ||
      typeof data.confidence !== "number" ||
      isNaN(data.confidence)
    ) {
      return {
        low: 0,
        mid: 0,
        high: 0,
      }
    }

    return {
      low: Math.max(40, data.confidence - 5),
      mid: data.confidence,
      high: Math.max(40, data.confidence - 10),
    }
  }

  const conf = getConfidence()

  const getPriceLevels = () => {
    if (!data?.price) return {}

    const nums = data.price
      .replace(/[₹,]/g, "")
      .split("-")
      .map(Number)

    if (nums.length !== 2 || nums.some(isNaN)) return {}

    const low = nums[0]
    const high = nums[1]
    const mid = Math.round((low + high) / 2)

    return {
      low: `₹${low}`,
      mid: `₹${mid}`,
      high: `₹${high}`,
    }
  }

  const priceLevels = getPriceLevels()

  const getCalculation = () => {
    if (!data || !data.breakdown) return []

    const base = [...data.breakdown]

    if (activeCalc === "low") {
      return [...base, ["Lower price positioning", -5]]
    }

    if (activeCalc === "mid") {
      return [...base, ["Balanced pricing decision", 0]]
    }

    if (activeCalc === "high") {
      return [...base, ["Higher price risk factor", -10]]
    }

    return base
  }

  const formatExplanation = (text) => {
    if (!text) return null

    return text.split("\n").map((line, i) => {
      if (line.startsWith("**") && line.endsWith("**")) {
        return (
          <h3
            key={i}
            className="text-lg font-bold text-[#F4C430] mt-4 mb-1"
          >
            {line.replace(/\*\*/g, "")}
          </h3>
        )
      }

      if (line.trim() === "") {
        return <div key={i} className="h-2" />
      }

      return (
        <p key={i} className="text-[#F8F4E8] leading-7">
          {line}
        </p>
      )
    })
  }

  const getSTP = () => {
    const text = `${productName} ${category}`.toLowerCase()

    if (
      text.includes("honey") ||
      text.includes("rice") ||
      text.includes("coffee") ||
      text.includes("chocos")
    ) {
      return {
        segment: "Families, health-conscious buyers, repeat households",
        target: "Daily grocery shoppers",
        position: "Affordable trusted essential product",
      }
    }

    if (
      text.includes("iphone") ||
      text.includes("earbuds") ||
      text.includes("tv") ||
      text.includes("laptop") ||
      text.includes("phone")
    ) {
      return {
        segment: "Students, professionals, tech upgraders",
        target: "Value + feature seeking users",
        position: "Smart performance-driven technology",
      }
    }

    if (
      text.includes("nike") ||
      text.includes("shirt") ||
      text.includes("jeans") ||
      text.includes("shoe")
    ) {
      return {
        segment: "Youth, office buyers, style-conscious users",
        target: "Fashion-oriented consumers",
        position: "Lifestyle + identity branding",
      }
    }

    return {
      segment: "Mass market mixed buyers",
      target: "General consumers",
      position: "Balanced value offering",
    }
  }

  const stp = getSTP()

  return (
    <div
      className="min-h-screen text-white p-8 md:p-10 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg,#173510 0%, #214915 45%, #10240B 100%)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none">

        <div
          style={{
            position: "absolute",
            top: "8%",
            left: "10%",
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
            right: "8%",
            bottom: "10%",
            width: "420px",
            height: "420px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            filter: "blur(120px)",
          }}
        />

      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">

          <Button
            onClick={() => navigate("/platform")}
            className="bg-white/10 border border-white/20 text-[#F8F4E8] hover:bg-white/20 backdrop-blur-md rounded-xl px-4 py-2"
          >
            ← Back
          </Button>

          <h1 className="text-4xl font-bold text-[#F8F4E8]">
            Pricing Engine <span className="text-[#F4C430]">⚡</span>
          </h1>

        </div>

        {/* Form */}
        <div className="glass p-6 space-y-4">

          <div className="grid md:grid-cols-2 gap-4">

            <input
              placeholder="Product Name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="input"
            />

            <input
              placeholder="Variant / Model / Size"
              value={variant}
              onChange={(e) => setVariant(e.target.value)}
              className="input"
            />

            <input
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input"
            />

            <select
              value={tier}
              onChange={(e) => setTier(e.target.value)}
              className="input"
            >
              <option value="">Tier</option>
              <option>Budget</option>
              <option>Mid</option>
              <option>Premium</option>
              <option>Luxury</option>
            </select>

            <input
              placeholder="Unit Cost"
              value={unitCost}
              onChange={(e) => setUnitCost(e.target.value)}
              className="input"
            />

            <input
              placeholder="Your Current Price"
              value={currentPrice}
              onChange={(e) => setCurrentPrice(e.target.value)}
              className="input"
            />

            <input
              placeholder="Competitor Price"
              value={competitorPrice}
              onChange={(e) => setCompetitorPrice(e.target.value)}
              className="input"
            />

            <input
              placeholder="Expected Launch Price"
              value={expectedLaunchPrice}
              onChange={(e) =>
                setExpectedLaunchPrice(e.target.value)
              }
              className="input"
            />

            <select
              value={demandLevel}
              onChange={(e) => setDemandLevel(e.target.value)}
              className="input"
            >
              <option value="">Demand Level</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <select
              value={brandPosition}
              onChange={(e) => setBrandPosition(e.target.value)}
              className="input"
            >
              <option value="">Brand Position</option>
              <option>Budget</option>
              <option>Mid</option>
              <option>Premium</option>
              <option>Luxury</option>
            </select>

            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="input md:col-span-2"
            >
              <option value="">Goal</option>
              <option>Maximize Profit</option>
              <option>Gain Market Share</option>
              <option>Retain Customers</option>
              <option>Balanced Growth</option>
            </select>

          </div>

          <button
            onClick={handleSubmit}
            className="btn w-full"
          >
            Generate ⚡
          </button>

          {loading && (
            <div className="flex flex-col items-center mt-4 gap-2">

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: 1,
                  ease: "linear",
                }}
                className="w-6 h-6 border-2 border-[#F4C430] border-t-transparent rounded-full"
              />

              <p className="text-sm text-[#F4C430]">
                AI is thinking...
              </p>

            </div>
          )}

        </div>

        {/* Output */}
        {data?.price && (
          <div className="mt-8 space-y-4">

            <div className="card">
              <p className="text-sm text-[#D8D2C2] mb-1">
                Suggested Price
              </p>

              <p className="text-2xl font-bold text-[#F8F4E8]">
                {data.price}
              </p>
            </div>

            <div className="card">
              <p className="text-sm text-[#D8D2C2] mb-1">
                Strategy Used
              </p>

              <p className="text-xl font-semibold text-[#F8F4E8]">
                {data.strategy || "--"}
              </p>
            </div>

            <div className="card">
              <p className="text-sm text-[#D8D2C2] mb-3">
                STP Intelligence
              </p>

              <p className="text-[#F8F4E8] leading-7">
                <span className="text-[#F4C430] font-semibold">
                  Segment:
                </span>{" "}
                {stp.segment}
              </p>

              <p className="text-[#F8F4E8] leading-7 mt-2">
                <span className="text-[#F4C430] font-semibold">
                  Target:
                </span>{" "}
                {stp.target}
              </p>

              <p className="text-[#F8F4E8] leading-7 mt-2">
                <span className="text-[#F4C430] font-semibold">
                  Positioning:
                </span>{" "}
                {stp.position}
              </p>
            </div>

            <div className="card">
              <p className="text-sm text-[#D8D2C2] mb-2">
                Explanation
              </p>

              <div className="space-y-1">
                {formatExplanation(typedText)}
              </div>
            </div>

            <div className="card">
              <p className="text-sm text-[#D8D2C2] mb-1">
                Confidence
              </p>

              <p className="text-2xl font-bold mb-3 text-[#F8F4E8]">
                {conf.mid || "--"}%
              </p>

              <div className="w-full h-2 bg-black/30 rounded">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${conf.mid || 0}%`,
                  }}
                  className="h-2 rounded"
                  style={{
                    background:
                      "linear-gradient(90deg,#F4C430,#FFD95A)",
                  }}
                />
              </div>

              <div className="grid grid-cols-3 gap-3 text-center mt-4">
                {["low", "mid", "high"].map((type) => (
                  <div key={type}>
                    <p className="text-xs text-[#D8D2C2] capitalize">
                      {type}
                    </p>

                    <p className="text-[#F8F4E8]">
                      {conf[type] || 0}%
                    </p>

                    <p className="text-lg font-bold mt-1 text-[#F4C430]">
                      {priceLevels[type] || "--"}
                    </p>

                    <button
                      onClick={() => setActiveCalc(type)}
                      className="text-xs text-[#F4C430] mt-1 hover:text-[#FFD95A]"
                    >
                      Check Calculation
                    </button>
                  </div>
                ))}
              </div>

              {activeCalc && (
                <div className="mt-6 flex justify-center">

                  <div className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-center w-[300px]">

                    {getCalculation().map((b, i) => (
                      <div
                        key={i}
                        className="text-[#F8F4E8]"
                      >
                        {b[0]}: {b[1]}
                      </div>
                    ))}

                    <div className="text-[#F4C430] mt-2">
                      {activeCalc.toUpperCase()} confidence logic
                    </div>

                  </div>

                </div>
              )}

            </div>

          </div>
        )}

      </div>

      <style>{`
        .glass {
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(244,196,48,0.14);
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.25);
        }

        .input {
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          background: rgba(248,244,232,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          color: #F8F4E8;
          outline: none;
        }

        .input::placeholder {
          color: rgba(248,244,232,0.45);
        }

        .input:focus {
          border: 1px solid rgba(244,196,48,0.55);
          box-shadow: 0 0 0 3px rgba(244,196,48,0.12);
        }

        select.input {
          appearance: none;
          -webkit-appearance: none;
          -moz-appearance: none;
          cursor: pointer;
        }

        select.input option {
          background: #1f3d14;
          color: #F8F4E8;
        }

        .btn {
          background: linear-gradient(90deg,#F4C430,#FFD95A);
          color: #111;
          padding: 11px 18px;
          border-radius: 10px;
          font-weight: 700;
          transition: 0.25s ease;
        }

        .btn:hover {
          transform: translateY(-1px) scale(1.01);
          box-shadow: 0 10px 24px rgba(244,196,48,0.28);
        }

        .card {
          background: rgba(255,255,255,0.05);
          padding: 15px;
          border-radius: 15px;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 16px 40px rgba(0,0,0,0.18);
        }
      `}</style>

    </div>
  )
}

export default Pricing