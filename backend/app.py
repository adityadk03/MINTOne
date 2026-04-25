from flask import Flask, request, jsonify
from flask_cors import CORS
from openai import OpenAI
from pymongo import MongoClient
from datetime import datetime
from bson.objectid import ObjectId
import os

app = Flask(__name__)
CORS(app)

# ---------------- OPENAI / GROQ ----------------
client = OpenAI(
    api_key = os.getenv("GROQ_API_KEY")
    base_url="https://api.groq.com/openai/v1"
)

# ---------------- MONGODB ----------------
mongo_client = MongoClient("mongodb://localhost:27017/")
db = mongo_client["mintone"]

sales_collection = db["sales_data"]
pricing_collection = db["pricing_requests"]
negotiation_collection = db["negotiation_logs"]
products_collection = db["products_master"]

# ---------------- NEGOTIATION MEMORY ----------------
conversation_memory = []

# ---------------- CONFIDENCE ----------------
def calculate_confidence_v2(
    current_price,
    competitor_price,
    expected_launch_price,
    unit_cost,
    demand_level,
    brand_position
):
    confidence = 85
    breakdown = [("Base confidence", 85)]

    try:
        current_price = float(current_price)
        competitor_price = float(competitor_price)
        expected_launch_price = float(expected_launch_price)
        unit_cost = float(unit_cost)
    except:
        current_price = 0
        competitor_price = 0
        expected_launch_price = 0
        unit_cost = 0

    if expected_launch_price <= 0 or unit_cost <= 0:
        confidence -= 20
        breakdown.append(("Invalid pricing inputs", -20))

    margin = expected_launch_price - unit_cost

    if margin <= 0:
        confidence -= 30
        breakdown.append(("No profit margin", -30))
    elif margin < unit_cost * 0.1:
        confidence -= 15
        breakdown.append(("Low profit margin", -15))
    else:
        breakdown.append(("Healthy margin", 0))

    if competitor_price > 0:
        gap = ((expected_launch_price - competitor_price) / competitor_price) * 100

        if gap > 20:
            confidence -= 15
            breakdown.append(("Too expensive vs competitor", -15))
        elif gap > 10:
            confidence -= 8
            breakdown.append(("Slightly premium vs competitor", -8))
        elif gap < -10:
            confidence -= 5
            breakdown.append(("Aggressive low pricing", -5))
        else:
            breakdown.append(("Competitive market fit", 0))

    demand = (demand_level or "").lower()

    if demand == "high":
        confidence += 5
        breakdown.append(("High demand advantage", +5))
    elif demand == "low":
        confidence -= 10
        breakdown.append(("Low demand caution", -10))

    brand = (brand_position or "").lower()

    if brand == "premium":
        confidence += 5
        breakdown.append(("Premium brand flexibility", +5))
    elif brand == "budget":
        confidence -= 5
        breakdown.append(("Budget brand price sensitivity", -5))

    confidence = max(40, min(confidence, 95))

    return confidence, breakdown


# ---------------- PRICING ----------------
@app.route("/pricing", methods=["POST"])
def pricing():
    try:
        data = request.get_json()

        product_name = data.get("productName", "")
        unit_cost = float(data.get("unitCost", 0))
        current_price = float(data.get("currentPrice", 0))
        competitor_price = float(data.get("competitorPrice", 0))
        expected_launch_price = float(data.get("expectedLaunchPrice", 0))
        demand_level = data.get("demandLevel", "")
        brand_position = data.get("brandPosition", "")
        goal = data.get("goal", "")

        recommended = expected_launch_price

        if competitor_price > 0:
            avg_price = (competitor_price + current_price) / 2
            recommended = (recommended + avg_price) / 2

        if demand_level.lower() == "high":
            recommended *= 1.05
        elif demand_level.lower() == "low":
            recommended *= 0.95

        if brand_position.lower() == "premium":
            recommended *= 1.05
        elif brand_position.lower() == "budget":
            recommended *= 0.96

        min_price = int(recommended * 0.97)
        max_price = int(recommended * 1.03)

        price_range = f"₹{min_price} - ₹{max_price}"

        if goal.lower() == "maximize profit":
            strategy = "Profit Maximization Pricing"
        elif goal.lower() == "gain market share":
            strategy = "Competitive Penetration Pricing"
        elif goal.lower() == "retain customers":
            strategy = "Retention Focus Pricing"
        else:
            strategy = "Balanced Smart Pricing"

        prompt = f"""
You are a senior pricing strategist helping a company owner.

Analyze this product pricing scenario deeply.

Product Name: {product_name}
Unit Cost: ₹{unit_cost}
Current Price: ₹{current_price}
Competitor Price: ₹{competitor_price}
Expected Launch Price: ₹{expected_launch_price}
Demand Level: {demand_level}
Brand Position: {brand_position}
Business Goal: {goal}

Give response in this format:

Pricing Logic:
• Explain why this price makes sense.

Market Strategy:
• Compare with competitor.
• Explain positioning.

Profitability Insight:
• Explain margin sustainability.

Risk Factors:
• Mention pricing risks.

Best Move:
• Final recommendation in sharp founder style.
"""

        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.2,
            max_tokens=700
        )

        explanation = response.choices[0].message.content

        confidence, breakdown = calculate_confidence_v2(
            current_price,
            competitor_price,
            expected_launch_price,
            unit_cost,
            demand_level,
            brand_position
        )

        pricing_collection.insert_one({
            "product_name": product_name,
            "unit_cost": unit_cost,
            "current_price": current_price,
            "competitor_price": competitor_price,
            "expected_launch_price": expected_launch_price,
            "demand_level": demand_level,
            "brand_position": brand_position,
            "goal": goal,
            "price_range": price_range,
            "confidence": confidence,
            "strategy": strategy,
            "created_at": datetime.utcnow()
        })

        return jsonify({
            "price": price_range,
            "strategy": strategy,
            "explanation": explanation,
            "confidence": confidence,
            "breakdown": breakdown
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ---------------- NEGOTIATION (REAL PRODUCT RAG) ----------------
@app.route("/negotiate", methods=["POST"])
def negotiate():
    global conversation_memory

    try:
        data = request.get_json()

        product_name = data.get("product_name", "").strip()
        variant = data.get("variant", "").strip()
        user_query = data.get("query", "").strip()

        if not product_name:
            return jsonify({
                "reply": "Please select a product.",
                "insights_used": []
            }), 400

        if not user_query:
            return jsonify({
                "reply": "Please enter your negotiation query.",
                "insights_used": []
            }), 400

        # Fetch exact product from products master
        query_filter = {"product_name": product_name}

        if variant:
            query_filter["variant"] = variant

        product = products_collection.find_one(query_filter)

        if not product:
            return jsonify({
                "reply": f"No product data found for {product_name}.",
                "insights_used": []
            }), 404

        current_price = float(product.get("current_price", 0))
        competitor_price = float(product.get("competitor_price", 0))
        unit_cost = float(product.get("unit_cost", 0))

        category = product.get("category", "")
        variant = product.get("variant", "")

        margin = current_price - unit_cost

        # Revenue share estimate
        all_records = list(products_collection.find({}, {"_id": 0}))
        total_revenue = 0
        product_revenue = 0

        for item in all_records:
            price = float(item.get("current_price", 0))
            total_revenue += price

            if item.get("product_name") == product_name:
                product_revenue += price

        revenue_share = 0

        if total_revenue > 0:
            revenue_share = round(
                (product_revenue / total_revenue) * 100,
                1
            )

        insights_used = [
            f"{product_name} ({variant})",
            f"Category: {category}",
            f"Selling Price: ₹{current_price}",
            f"Competitor Price: ₹{competitor_price}",
            f"Unit Cost: ₹{unit_cost}",
            f"Gross Margin: ₹{margin}",
            f"Estimated Revenue Share: {revenue_share}%"
        ]

        system_prompt = f"""
You are MintOne Negotiation AI.

You are a world-class business negotiation strategist helping founders.

Use the internal business data below.

Product Name: {product_name}
Variant: {variant}
Category: {category}
Current Selling Price: ₹{current_price}
Competitor Price: ₹{competitor_price}
Unit Cost: ₹{unit_cost}
Gross Margin: ₹{margin}
Estimated Monthly Revenue Share: {revenue_share}%

User Negotiation Issue:
{user_query}

Respond ONLY in this format:

Situation Analysis:
- Explain what is happening.

Leverage / Hidden Dynamics:
- Explain power balance.

Best Strategy:
- What user should do.

What To Say:
- Exact script user can use.

Risks:
- What to avoid.

Final Verdict:
- Strong founder-style recommendation.
"""

        messages = [
            {"role": "system", "content": system_prompt}
        ]

        messages.extend(conversation_memory[-6:])

        messages.append({
            "role": "user",
            "content": user_query
        })

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=messages,
            temperature=0.4,
            max_tokens=900
        )

        reply = response.choices[0].message.content

        conversation_memory.append({
            "role": "user",
            "content": user_query
        })

        conversation_memory.append({
            "role": "assistant",
            "content": reply
        })

        conversation_memory = conversation_memory[-8:]

        negotiation_collection.insert_one({
            "product_name": product_name,
            "variant": variant,
            "message": user_query,
            "reply": reply,
            "insights_used": insights_used,
            "created_at": datetime.utcnow()
        })

        return jsonify({
            "reply": reply,
            "insights_used": insights_used
        })

    except Exception as e:
        return jsonify({
            "reply": str(e),
            "insights_used": []
        }), 500

@app.route("/write-email", methods=["POST"])
def write_email():
    try:
        data = request.get_json()

        context = data.get("context", "")
        product = data.get("product_name", "")

        prompt = f"""
You are a professional business communication expert.

Based on the negotiation context below, write a polished business email.

Product: {product}

Context:
{context}

Return only the email with:

Subject:
Email:
"""

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.4,
            max_tokens=600
        )

        return jsonify({
            "reply": response.choices[0].message.content
        })

    except Exception as e:
        return jsonify({
            "reply": str(e)
        }), 500

# ---------------- HISTORY ROUTES ----------------

@app.route("/history/pricing", methods=["GET"])
def pricing_history():
    try:
        data = list(
            pricing_collection.find({}, {"_id": 0})
            .sort("created_at", -1)
            .limit(50)
        )
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/history/negotiation", methods=["GET"])
def negotiation_history():
    try:
        data = list(
            negotiation_collection.find({}, {"_id": 0})
            .sort("created_at", -1)
            .limit(50)
        )
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------------- DASHBOARD APIs ----------------

@app.route("/dashboard/sales", methods=["GET"])
def dashboard_sales():
    try:
        data = list(sales_collection.find({}, {"_id": 0}))
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/dashboard/requests", methods=["GET"])
def dashboard_requests():
    try:
        data = list(pricing_collection.find({}, {"_id": 0}))
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/products", methods=["GET"])
def get_products():
    try:
        data = list(products_collection.find({}))

        for item in data:
            item["_id"] = str(item["_id"])

        return jsonify(data)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/products/add", methods=["POST"])
def add_product():
    try:
        data = request.get_json()

        name = data.get("product_name", "").strip()
        variant = data.get("variant", "").strip()

        existing = products_collection.find_one({
            "product_name": name,
            "variant": variant
        })

        if existing:
            return jsonify({
                "error": "Product variant already exists. Use Edit instead."
            }), 400

        products_collection.insert_one({
            "product_name": name,
            "variant": variant,
            "category": data.get("category", ""),
            "brand_tier": data.get("brand_tier", "Mid"),
            "current_price": float(data.get("current_price", 0)),
            "competitor_price": float(data.get("competitor_price", 0)),
            "unit_cost": float(data.get("unit_cost", 0)),
            "created_at": datetime.utcnow()
        })

        return jsonify({"message": "Product added"})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/products/<id>", methods=["DELETE"])
def delete_product(id):
    try:
        from bson import ObjectId

        products_collection.delete_one({
            "_id": ObjectId(id)
        })

        return jsonify({"message": "Deleted"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
@app.route("/products/<id>", methods=["PUT"])
def update_product(id):
    try:
        data = request.json

        products_collection.update_one(
            {"_id": ObjectId(id)},
            {
                "$set": {
                    "product_name": data.get("product_name", ""),
                    "variant": data.get("variant", ""),
                    "category": data.get("category", ""),
                    "brand_tier": data.get("brand_tier", "Mid"),
                    "current_price": float(data.get("current_price", 0)),
                    "competitor_price": float(data.get("competitor_price", 0)),
                    "unit_cost": float(data.get("unit_cost", 0))
                }
            }
        )

        return jsonify({"message": "Updated successfully"})

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
    @app.route("/dashboard/full", methods=["GET"])
    def dashboard_full():
        pricing = list(pricing_collection.find({}, {"_id": 0}))
        products = list(products_collection.find({}, {"_id": 0}))

        return jsonify({
            "pricing": pricing,
            "products": products
        })
    
# ---------------- RUN ----------------
if __name__ == "__main__":
    app.run(debug=True)