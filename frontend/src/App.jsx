import React, { useState, useEffect } from "react";
import { prefectures } from "./prefectures";

export default function App() {
  const [correctPref, setCorrectPref] = useState("");
  const [options, setOptions] = useState([]);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");

  // 都道府県をランダムに選ぶ関数
  const getRandomPref = () => {
    const index = Math.floor(Math.random() * prefectures.length);
    return prefectures[index];
  };

  // 4択を生成する関数
  const generateQuiz = () => {
    const correct = getRandomPref();
    const choices = new Set([correct]);
    while (choices.size < 4) {
      choices.add(getRandomPref());
    }
    const shuffled = [...choices].sort(() => Math.random() - 0.5);
    setCorrectPref(correct);
    setOptions(shuffled);
    setMessage("");
  };

  // 最初のクイズ生成
  useEffect(() => {
    generateQuiz();
  }, []);

  const handleAnswer = (selected) => {
    if (selected === correctPref) {
      setScore((prev) => prev + 1);
      setMessage("✅ 正解！");
    } else {
      setMessage(`❌ 不正解（正解は ${correctPref}）`);
    }

    setTimeout(() => {
      generateQuiz();
    }, 1000);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>都道府県当てクイズ</h1>
      <p>スコア: {score}</p>

      <div
        style={{
          width: "200px",
          height: "200px",
          margin: "20px auto",
          backgroundColor: "#ddd",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span>🌀 {correctPref}（画像仮）</span>
      </div>

      <div>
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => handleAnswer(opt)}
            style={{
              margin: "10px",
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {opt}
          </button>
        ))}
      </div>

      <p>{message}</p>
    </div>
  );
}
