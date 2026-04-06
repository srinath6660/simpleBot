import json
import os
import socket
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

with open("qa_data.json") as f:
    qa_data = json.load(f)

qa_lookup = {item["id"]: item for item in qa_data}


@app.route("/api/questions", methods=["GET"])
def get_questions():
    questions = [{"id": q["id"], "question": q["question"]} for q in qa_data]
    return jsonify(questions)


@app.route("/api/answer/<int:question_id>", methods=["GET"])
def get_answer(question_id):
    item = qa_lookup.get(question_id)
    if not item:
        return jsonify({"error": "Question not found"}), 404
    return jsonify({"question": item["question"], "answer": item["answer"]})


def find_free_port():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("", 0))
        return s.getsockname()[1]


if __name__ == "__main__":
    port = int(os.environ.get("FLASK_PORT", 0)) or find_free_port()
    print(f"\n  Backend running on: http://127.0.0.1:{port}\n")
    app.run(debug=True, host="0.0.0.0", port=port)
