import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function PricingHistory() {
  const [records, setRecords] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    fetch("http://127.0.0.1:5000/history/pricing")
      .then((res) => res.json())
      .then((data) => setRecords(data))
      .catch((err) => console.log(err))
  }, [])

  const getMargin = (item) => {
    const sell =
      Number(item.expected_launch_price || 0)

    const cost =
      Number(item.unit_cost || 0)

    if (!sell || !cost) return "0"

    return (
      ((sell - cost) / sell) *
      100
    ).toFixed(1)
  }

  const getMarket = (item) => {
    return (
      item.brand_position ||
      item.market ||
      "General"
    )
  }

  const getCost = (item) => {
    return (
      item.unit_cost ||
      item.cost ||
      0
    )
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#2A5E1A 0%, #214915 45%, #10240B 100%)",
        color: "#F8F4E8",
        padding: "48px",
        fontFamily:
          "'Inter', 'Segoe UI', sans-serif",
      }}
    >
      {/* Title */}
      <div
        style={{
          marginBottom: "18px",
        }}
      >
        <h1
          style={{
            fontSize: "52px",
            margin: 0,
            fontWeight: "800",
            letterSpacing: "-1px",
          }}
        >
          Pricing{" "}
          <span
            style={{
              color: "#F4C430",
            }}
          >
            History
          </span>
        </h1>
      </div>

      {/* Back Button BELOW Title */}
      <div
        style={{
          marginBottom: "36px",
        }}
      >
        <button
          onClick={() => navigate("/platform")}
          style={{
            padding: "12px 26px",
            borderRadius: "999px",
            border: "1px solid rgba(255,255,255,0.08)",
            cursor: "pointer",
            background: "#F4C430",
            color: "#111",
            fontWeight: "800",
            fontSize: "15px",
            boxShadow:
              "0 10px 25px rgba(244,196,48,0.22)",
          }}
        >
          ← Back
        </button>
      </div>

      {/* Records */}
      <div
        style={{
          display: "grid",
          gap: "24px",
        }}
      >
        {records.length === 0 ? (
          <p
            style={{
              fontSize: "18px",
              opacity: 0.8,
            }}
          >
            No pricing history yet.
          </p>
        ) : (
          records.map((item, index) => (
            <div
              key={index}
              style={{
                background:
                  "rgba(255,255,255,0.05)",
                border:
                  "1px solid rgba(255,255,255,0.08)",
                borderRadius: "28px",
                padding: "28px",
                backdropFilter:
                  "blur(14px)",
                boxShadow:
                  "0 18px 50px rgba(0,0,0,0.16)",
              }}
            >
              {/* Product Name */}
              <p
                style={{
                  margin: "0 0 8px 0",
                  fontSize: "14px",
                  opacity: 0.72,
                  letterSpacing: "0.4px",
                }}
              >
                PRODUCT
              </p>

              <h2
                style={{
                  margin: "0 0 14px 0",
                  fontSize: "30px",
                  fontWeight: "800",
                  color: "#F8F4E8",
                }}
              >
                {item.product_name ||
                  "Unnamed Product"}
              </h2>

              {/* Price Range */}
              <p
                style={{
                  margin:
                    "0 0 18px 0",
                  fontSize: "24px",
                  fontWeight: "800",
                  color: "#F4C430",
                }}
              >
                {item.price_range}
              </p>

              {/* Details */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit,minmax(220px,1fr))",
                  gap: "14px",
                  fontSize: "18px",
                  lineHeight: 1.7,
                }}
              >
                <p>
                  <strong>Cost:</strong>{" "}
                  ₹{getCost(item)}
                </p>

                <p>
                  <strong>Margin:</strong>{" "}
                  {getMargin(item)}%
                </p>

                <p>
                  <strong>Market:</strong>{" "}
                  {getMarket(item)}
                </p>

                <p>
                  <strong>Strategy:</strong>{" "}
                  {item.strategy}
                </p>

                <p>
                  <strong>Confidence:</strong>{" "}
                  {item.confidence}%
                </p>

                <p>
                  <strong>Demand:</strong>{" "}
                  {item.demand_level ||
                    "Medium"}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default PricingHistory