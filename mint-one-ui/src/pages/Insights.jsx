import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  ResponsiveContainer,
  Legend,
} from "recharts"

function Insights() {
  const navigate = useNavigate()

  const [range] = useState("all")
  const [loading, setLoading] = useState(true)

  const [summary, setSummary] = useState({
    avgConfidence: "0%",
    profitMargin: "0%",
    riskLevel: "Low",
    totalProducts: 0,
    pricingRuns: 0,
  })

  const [chartData, setChartData] = useState([])
  const [trendData, setTrendData] = useState([])
  const [categoryData, setCategoryData] = useState([])

  useEffect(() => {
    loadDashboard()
  }, [])

  const loadDashboard = async () => {
    setLoading(true)

    try {
      const [pricingRes, productRes] = await Promise.all([
        fetch("http://127.0.0.1:5000/dashboard/requests"),
        fetch("http://127.0.0.1:5000/products"),
      ])

      const pricingRaw = await pricingRes.json()
      const productsRaw = await productRes.json()

      const pricingData = Array.isArray(pricingRaw) ? pricingRaw : []
      const productsMaster = Array.isArray(productsRaw) ? productsRaw : []

      if (pricingData.length === 0 && productsMaster.length === 0) {
        setChartData([])
        setTrendData([])
        setCategoryData([])
        setLoading(false)
        return
      }

      const filtered = pricingData

      const products = filtered.map((item, index) => {
        const launch = Number(item.expected_launch_price || 0)
        const cost = Number(item.unit_cost || 0)
        const confidence = Number(item.confidence || 0)
        const competitor = Number(item.competitor_price || 0)

        const profit = launch - cost
        const margin = launch > 0 ? (profit / launch) * 100 : 0

        return {
          name: item.product_name || `#${index + 1}`,
          fullName: item.product_name || `#${index + 1}`,
          price: launch,
          competitorPrice: competitor,
          profit,
          margin,
          confidence,
        }
      })

      const trend = products

      const avgConfidence =
        products.length > 0
          ? products.reduce((a, b) => a + b.confidence, 0) / products.length
          : 0

      const totalRevenue = products.reduce(
        (sum, item) => sum + item.price,
        0
      )

      const totalCost = filtered.reduce(
        (sum, item) => sum + Number(item.unit_cost || 0),
        0
      )

      const avgMargin =
        totalRevenue > 0
        ? ((totalRevenue - totalCost) / totalRevenue) * 100
        : 0

      let risk = "Low"

      if (avgConfidence < 80) risk = "Medium"
      if (avgConfidence < 65) risk = "High"

      const categoryMap = {}

      productsMaster.forEach((item) => {
        const cat = item.category || "General"
        categoryMap[cat] = (categoryMap[cat] || 0) + 1
      })

      const categories = Object.keys(categoryMap).map((key) => ({
        name: key,
        count: categoryMap[key],
      }))

      setSummary({
        avgConfidence: `${avgConfidence.toFixed(1)}%`,
        profitMargin: `${avgMargin.toFixed(1)}%`,
        riskLevel: risk,
        totalProducts: productsMaster.length,
        pricingRuns: pricingData.length,
      })

      setChartData(products)
      setTrendData(trend)
      setCategoryData(categories)
    } catch (error) {
      console.error(error)
    }

    setLoading(false)
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload

      return (
        <div className="bg-[#18361A] border border-[#F4C430]/20 rounded-xl px-4 py-3 shadow-xl">
          <p className="text-[#F8F4E8] font-semibold mb-1">
            {data.fullName || label}
          </p>

          {data.price !== undefined && (
            <p className="text-[#F4C430] text-sm">
              Your Price: ₹{Math.round(data.price)}
            </p>
          )}

          {data.competitorPrice !== undefined && (
            <p className="text-red-400 text-sm">
              Competitor: ₹{Math.round(data.competitorPrice)}
            </p>
          )}

          {data.profit !== undefined && (
            <p className="text-green-400 text-sm">
              Profit: ₹{Math.round(data.profit)}
            </p>
          )}

          {data.margin !== undefined && (
            <p className="text-blue-400 text-sm">
              Margin: {data.margin.toFixed(1)}%
            </p>
          )}

          {data.count !== undefined && (
            <p className="text-[#F4C430] text-sm">
              Products: {data.count}
            </p>
          )}
        </div>
      )
    }

    return null
  }

  const axisStyle = {
    fill: "#F8F4E8",
    fontSize: 14,
    fontWeight: 500,
  }

  return (
    <div
      className="min-h-screen p-10"
      style={{
        background:
          "linear-gradient(135deg,#173510 0%, #214915 42%, #10240B 100%)",
        color: "#F8F4E8",
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
        <div className="flex items-center gap-4">
          <Button
            onClick={() => navigate("/platform")}
            className="bg-white/10 border border-white/20 text-[#F8F4E8] hover:bg-white/20 rounded-xl px-4 py-2"
          >
            ← Back
          </Button>

          <h1
            className="text-4xl font-bold tracking-tight"
            style={{
              fontFamily: "Georgia, serif",
            }}
          >
            Insights Dashboard{" "}
            <span className="text-[#F4C430]">📊</span>
          </h1>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid md:grid-cols-5 gap-6 mb-10">
        <Card className="p-4 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl">
          <CardContent>
            <h2 className="text-sm text-[#F8F4E8]/70">Avg Confidence</h2>
            <p className="text-3xl font-bold mt-2 text-[#F4C430]">
              {summary.avgConfidence}
            </p>
          </CardContent>
        </Card>

        <Card className="p-4 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl">
          <CardContent>
            <h2 className="text-sm text-[#F8F4E8]/70">Profit Margin</h2>
            <p className="text-3xl font-bold mt-2">
              {summary.profitMargin}
            </p>
          </CardContent>
        </Card>

        <Card className="p-4 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl">
          <CardContent>
            <h2 className="text-sm text-[#F8F4E8]/70">Risk Level</h2>

            <p
              className={`text-3xl font-bold mt-2 ${
                summary.riskLevel === "Low"
                  ? "text-green-400"
                  : summary.riskLevel === "Medium"
                  ? "text-yellow-400"
                  : "text-red-400"
              }`}
            >
              {summary.riskLevel}
            </p>
          </CardContent>
        </Card>

        <Card className="p-4 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl">
          <CardContent>
            <h2 className="text-sm text-[#F8F4E8]/70">Products Managed</h2>
            <p className="text-3xl font-bold mt-2">
              {summary.totalProducts}
            </p>
          </CardContent>
        </Card>

        <Card className="p-4 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl">
          <CardContent>
            <h2 className="text-sm text-[#F8F4E8]/70">Pricing Runs</h2>
            <p className="text-3xl font-bold mt-2">
              {summary.pricingRuns}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* STP */}
      <div className="mb-12">
        <h2
          className="mb-5 text-3xl font-bold"
          style={{ fontFamily: "Georgia, serif" }}
        >
          STP Intelligence
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-4 bg-white/5 border border-white/10 rounded-2xl">
            <CardContent>
              <h3 className="text-[#F4C430] font-semibold text-lg mb-3">
                Segmentation
              </h3>

              <p className="text-[#F8F4E8]/85 leading-7">
                • Price-sensitive buyers
                <br />
                • Premium customers
                <br />
                • Bulk resellers
                <br />
                • Health-focused users
              </p>
            </CardContent>
          </Card>

          <Card className="p-4 bg-white/5 border border-white/10 rounded-2xl">
            <CardContent>
              <h3 className="text-[#F4C430] font-semibold text-lg mb-3">
                Targeting
              </h3>

              <p className="text-[#F8F4E8]/85 leading-7">
                • Honey → Families
                <br />
                • Chocos → Kids & parents
                <br />
                • Protein → Gym users
                <br />
                • Coffee → Professionals
              </p>
            </CardContent>
          </Card>

          <Card className="p-4 bg-white/5 border border-white/10 rounded-2xl">
            <CardContent>
              <h3 className="text-[#F4C430] font-semibold text-lg mb-3">
                Positioning
              </h3>

              <p className="text-[#F8F4E8]/85 leading-7">
                • Honey = Natural wellness
                <br />
                • Protein = Performance fuel
                <br />
                • Chocos = Smart breakfast
                <br />
                • Coffee = Premium taste
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Pricing Trend */}
      <div className="mb-12">
        <h2
          className="mb-5 text-3xl font-bold"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Pricing Trend
        </h2>

        <ResponsiveContainer width="100%" height={380}>
          <LineChart
            data={trendData}
            margin={{
              top: 20,
              right: 30,
              left: 25,
              bottom: 70,
            }}
          >
            <CartesianGrid stroke="rgba(255,255,255,0.07)" />

            <XAxis
              dataKey="name"
              tick={axisStyle}
              interval={0}
              angle={-8}
              textAnchor="end"
              height={70}
              tickMargin={12}
            />

            <YAxis tick={axisStyle} />

            <Tooltip content={<CustomTooltip />} />
            <Legend />

            {/* Your Price */}
            <Line
              type="monotone"
              dataKey="price"
              stroke="#22C55E"
              strokeWidth={4}
              dot={{ r: 6, fill: "#22C55E" }}
              name="Your Price"
            />

            {/* Competitor Price */}
            <Line
              type="monotone"
              dataKey="competitorPrice"
              stroke="#F4C430"
              strokeWidth={4}
              dot={{ r: 6, fill: "#F4C430" }}
              name="Competitor Price"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Profit Analysis */}
      <div className="mb-12">
        <h2
          className="mb-5 text-3xl font-bold"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Profit Analysis
        </h2>

        <ResponsiveContainer width="100%" height={380}>
          <BarChart
            data={chartData}
            margin={{
              top: 20,
              right: 30,
              left: 25,
              bottom: 70,
            }}
          >
            <CartesianGrid stroke="rgba(255,255,255,0.07)" />

            <XAxis
              dataKey="name"
              tick={axisStyle}
              interval={0}
              angle={-8}
              textAnchor="end"
              height={70}
              tickMargin={12}
            />

            <YAxis tick={axisStyle} />
            <Tooltip content={<CustomTooltip />} />

            <Bar
              dataKey="profit"
              fill="#22C55E"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Categories */}
      <div>
        <h2
          className="mb-5 text-3xl font-bold"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Managed Product Categories
        </h2>

        <ResponsiveContainer width="100%" height={380}>
          <BarChart
            data={categoryData}
            margin={{
              top: 20,
              right: 30,
              left: 25,
              bottom: 40,
            }}
          >
            <CartesianGrid stroke="rgba(255,255,255,0.07)" />

            <XAxis dataKey="name" tick={axisStyle} />
            <YAxis tick={axisStyle} />

            <Tooltip content={<CustomTooltip />} />

            <Bar
              dataKey="count"
              fill="#F4C430"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Footer */}
      <div className="mt-10 text-[#F8F4E8]/60 text-sm">
        {loading
          ? "Loading merged analytics..."
          : "Showing merged pricing + product intelligence from MongoDB"}
      </div>
    </div>
  )
}

export default Insights 