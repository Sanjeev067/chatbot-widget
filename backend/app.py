from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "status": "ok",
        "message": "Chatbot backend is running"
    })


@app.route("/api/chat", methods=["GET", "POST"])
def chat():
    # Allow GET for quick browser testing
    if request.method == "GET":
        return jsonify({
            "message": "Chat endpoint is working. Please use POST to send messages."
        })

    # Handle POST request from frontend
    data = request.get_json(force=True)
    message = data.get("message", "").lower()

    print("Received message:", message)

    if "pricing" in message:
        reply = "Our pricing starts at ₹999 per month."
    elif "product" in message:
        reply = "AmplifyEase helps businesses automate customer engagement."
    elif "support" in message:
        reply = "Please share your email. Our support team will contact you."
    else:
        reply = "Thanks for reaching out! Could you please provide more details?"

    return jsonify({
        "reply": reply
    })


@app.route("/api/user", methods=["POST"])
def save_user():
    user_data = request.get_json(force=True)
    print("User info received:", user_data)

    return jsonify({
        "status": "success",
        "message": "User information saved successfully"
    })


if __name__ == "__main__":
    app.run(debug=True)
