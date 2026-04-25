import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

function ManageProducts() {
  const navigate = useNavigate()

  const emptyForm = {
    product_name: "",
    variant: "",
    category: "",
    brand_tier: "Mid",
    current_price: "",
    competitor_price: "",
    unit_cost: "",
  }

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    setLoading(true)

    try {
      const res = await fetch("http://127.0.0.1:5000/products")
      const data = await res.json()
      setProducts(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error(error)
      setProducts([])
    }

    setLoading(false)
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const handleAddOrUpdate = async (e) => {
    e.preventDefault()

    try {
      const url = editingId
        ? `http://127.0.0.1:5000/products/${editingId}`
        : "http://127.0.0.1:5000/products/add"

      const method = editingId ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (res.ok) {
        resetForm()
        loadProducts()
      } else {
        alert(data.error || "Failed to save product")
      }
    } catch (error) {
      console.error(error)
      alert("Backend connection failed")
    }
  }

  const handleDelete = async (id) => {
    try {
      await fetch(`http://127.0.0.1:5000/products/${id}`, {
        method: "DELETE",
      })
      loadProducts()
    } catch (error) {
      console.error(error)
    }
  }

  const handleEdit = (item) => {
    setEditingId(item._id)

    setForm({
      product_name: item.product_name || "",
      variant: item.variant || "",
      category: item.category || "",
      brand_tier: item.brand_tier || "Mid",
      current_price: item.current_price || "",
      competitor_price: item.competitor_price || "",
      unit_cost: item.unit_cost || "",
    })

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <div
      className="min-h-screen p-8 text-white"
      style={{
        background:
          "linear-gradient(135deg,#173510 0%, #214915 42%, #10240B 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate("/platform")}
              className="bg-white/10 border border-white/20 text-[#F8F4E8] hover:bg-white/20 rounded-xl px-4 py-2"
            >
              ← Back
            </Button>

            <h1 className="text-4xl font-bold text-[#F8F4E8]">
              Manage Products <span className="text-[#F4C430]">📦</span>
            </h1>
          </div>

          <div className="px-4 py-2 rounded-full bg-[#F4C430] text-black font-semibold">
            Universal Product DB
          </div>
        </div>

        {/* Form */}
        <motion.form
          onSubmit={handleAddOrUpdate}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-3 gap-4 mb-8 p-6 rounded-3xl border"
          style={{
            background: "rgba(255,255,255,0.04)",
            borderColor: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(18px)",
          }}
        >
          <input
            name="product_name"
            placeholder="Product Name"
            value={form.product_name}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none"
          />

          <input
            name="variant"
            placeholder="Variant / Model / Size"
            value={form.variant}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none"
          />

          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none"
          />

          <select
            name="brand_tier"
            value={form.brand_tier}
            onChange={handleChange}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none text-white"
          >
            <option value="Budget" className="text-black">Budget</option>
            <option value="Mid" className="text-black">Mid</option>
            <option value="Premium" className="text-black">Premium</option>
            <option value="Luxury" className="text-black">Luxury</option>
          </select>

          <input
            name="current_price"
            placeholder="Selling Price"
            type="number"
            value={form.current_price}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none"
          />

          <input
            name="competitor_price"
            placeholder="Competitor Price"
            type="number"
            value={form.competitor_price}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none"
          />

          <input
            name="unit_cost"
            placeholder="Unit Cost"
            type="number"
            value={form.unit_cost}
            onChange={handleChange}
            required
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 outline-none"
          />

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#F4C430] text-black font-bold hover:scale-[1.02] transition"
          >
            {editingId ? "Update Product" : "Add Product"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-6 py-3 rounded-xl bg-white/10 border border-white/10"
            >
              Cancel Edit
            </button>
          )}
        </motion.form>

        {/* Table */}
        <div
          className="rounded-3xl border overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.04)",
            borderColor: "rgba(255,255,255,0.08)",
          }}
        >
          <div className="grid grid-cols-9 gap-2 px-5 py-4 border-b border-white/10 text-[#F4C430] font-semibold text-sm">
            <div>Product</div>
            <div>Variant</div>
            <div>Category</div>
            <div>Tier</div>
            <div>Price</div>
            <div>Competitor</div>
            <div>Cost</div>
            <div>Edit</div>
            <div>Delete</div>
          </div>

          {loading ? (
            <div className="p-6 text-center text-white/70">
              Loading products...
            </div>
          ) : products.length === 0 ? (
            <div className="p-6 text-center text-white/70">
              No products added yet.
            </div>
          ) : (
            products.map((item, index) => (
              <motion.div
                key={item._id || index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-9 gap-2 px-5 py-4 border-b border-white/5 items-center text-sm"
              >
                <div>{item.product_name}</div>
                <div>{item.variant}</div>
                <div>{item.category}</div>
                <div>{item.brand_tier || "Mid"}</div>
                <div>₹{item.current_price}</div>
                <div>₹{item.competitor_price}</div>
                <div>₹{item.unit_cost}</div>

                <div>
                  <button
                    onClick={() => handleEdit(item)}
                    className="px-3 py-1 rounded-lg bg-blue-500/80 hover:bg-blue-500"
                  >
                    Edit
                  </button>
                </div>

                <div>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="px-3 py-1 rounded-lg bg-red-500/80 hover:bg-red-500"
                  >
                    Delete
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>

      </div>
    </div>
  )
}

export default ManageProducts