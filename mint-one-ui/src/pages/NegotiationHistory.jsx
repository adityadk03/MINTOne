import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function NegotiationHistory() {
  const [records, setRecords] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    fetch("http://127.0.0.1:5000/history/negotiation")
      .then((res) => res.json())
      .then((data) => setRecords(data))
      .catch((err) => console.log(err))
  }, [])

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#2A5E1A 0%, #214915 45%, #10240B 100%)",
        padding: "48px",
        color: "#F8F4E8",
        fontFamily: "'Inter','Segoe UI',sans-serif",
      }}
    >
      {/* HEADER */}
      <div style={{ marginBottom: "16px" }}>
        <h1
          style={{
            margin: 0,
            fontSize: "50px",
            fontWeight: "800",
            letterSpacing: "-1px",
          }}
        >
          Negotiation{" "}
          <span style={{ color: "#F4C430" }}>
            Deals
          </span>
        </h1>
      </div>

      {/* BACK BUTTON BELOW TITLE */}
      <div style={{ marginBottom: "34px" }}>
        <button
          onClick={() => navigate("/platform")}
          style={{
            padding: "12px 26px",
            borderRadius: "999px",
            border: "none",
            background: "#F4C430",
            color: "#111",
            fontWeight: "800",
            fontSize: "15px",
            cursor: "pointer",
            boxShadow:
              "0 10px 24px rgba(244,196,48,0.24)",
          }}
        >
          ← Back
        </button>
      </div>

      {/* CHAT HISTORY */}
      <div
        style={{
          display: "grid",
          gap: "26px",
        }}
      >
        {records.length === 0 ? (
          <p>No negotiation history found.</p>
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
                padding: "26px",
                backdropFilter: "blur(14px)",
                boxShadow:
                  "0 18px 45px rgba(0,0,0,0.16)",
              }}
            >
              {/* PRODUCT */}
              <div
                style={{
                  marginBottom: "18px",
                  fontSize: "14px",
                  opacity: 0.72,
                  letterSpacing: "0.4px",
                }}
              >
                PRODUCT
              </div>

              <h2
                style={{
                  margin: "0 0 24px 0",
                  color: "#F4C430",
                  fontSize: "30px",
                  fontWeight: "800",
                }}
              >
                {item.product_name ||
                  "Unknown Product"}
              </h2>

              {/* USER CHAT BUBBLE */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginBottom: "18px",
                }}
              >
                <div
                  style={{
                    maxWidth: "72%",
                    background:
                      "linear-gradient(135deg,#F4C430,#FFD95A)",
                    color: "#111",
                    padding: "16px 20px",
                    borderRadius:
                      "22px 22px 6px 22px",
                    fontWeight: "700",
                    lineHeight: 1.6,
                  }}
                >
                  {item.message}
                </div>
              </div>

              {/* AI CHAT BUBBLE */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-start",
                }}
              >
                <div
                  style={{
                    maxWidth: "82%",
                    background:
                      "rgba(255,255,255,0.06)",
                    color: "#F8F4E8",
                    padding: "18px 22px",
                    borderRadius:
                      "22px 22px 22px 6px",
                    lineHeight: 1.8,
                    fontSize: "17px",
                    whiteSpace: "pre-wrap",
                    border:
                      "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {item.reply}
                </div>
              </div>

              {/* INSIGHTS */}
              {item.insights_used &&
                item.insights_used.length >
                  0 && (
                  <div
                    style={{
                      marginTop: "18px",
                      padding: "14px",
                      borderRadius: "18px",
                      background:
                        "rgba(244,196,48,0.08)",
                      border:
                        "1px solid rgba(244,196,48,0.14)",
                    }}
                  >
                    <div
                      style={{
                        color: "#F4C430",
                        fontWeight: "700",
                        marginBottom: "8px",
                      }}
                    >
                      AI Insights Used
                    </div>

                    {item.insights_used.map(
                      (insight, i) => (
                        <div
                          key={i}
                          style={{
                            marginBottom:
                              "6px",
                            fontSize:
                              "15px",
                            opacity: 0.92,
                          }}
                        >
                          • {insight}
                        </div>
                      )
                    )}
                  </div>
                )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default NegotiationHistory