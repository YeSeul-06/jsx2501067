import { useState } from "react";
import "./App.css";
import { interviewQuestions } from "./questions";

import appImg from "./assets/app.png";
import SystemImg from "./assets/System.png";
import DatabaseImg from "./assets/Database.png";
import NetworkImg from "./assets/Network.png";
import InformationImg from "./assets/Information.png";
import dataImg from "./assets/data.jpg";
import securityImg from "./assets/security.png";
import InterviewImg from "./assets/Interview.jpg";

const jobImages = {
  "웹 개발자": appImg,
  "시스템 엔지니어": SystemImg,
  "데이터베이스 관리자": DatabaseImg,
  "네트워크 엔지니어": NetworkImg,
  "정보시스템 운영자": InformationImg,
  "데이터 분석가": dataImg,
  "정보보안 전문가": securityImg,
  "IT 신입 공통 질문": InterviewImg
};

function App() { 
  const [job, setJob] = useState("IT 신입 공통 질문");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);

  const generateQuestion = () => { 
    const questions = interviewQuestions[job];
    const random =
      questions[Math.floor(Math.random() * questions.length)];

    setQuestion(random);
    setFeedback("");
    setAnswer("");
    setScore(0);
  };

  const generateFeedback = () => { 
  if(answer.trim() === ""){ 
    setFeedback("답변을 입력해주세요.");
    setScore(0);
    return;
  }
  if(answer.length < 80){ 
    setFeedback("답변이 너무 짧습니다. 조금 더 자세히 작성해보세요.");
    setScore(35);
  }
  else if(answer.length < 145){
    setFeedback("답변은 적절해요! 하지만 조금 더 깊이 생각해볼까요?");
    setScore(75);
  }
  else{
    setFeedback("좋아요! 질문에 대한 답변이 충분히 작성되었습니다.");
    setScore(100);
  }};

  return ( 
    <div className="container">
      <h1>IT 직무 AI 면접 서비스</h1>

      <select
        value={job}
        onChange={(e) => setJob(e.target.value)}
      >
        {Object.keys(interviewQuestions).map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>

      <button onClick={generateQuestion}>
        질문 생성
      </button>

      {question && (
        <div className="question-box">
          <h3>면접 질문</h3>
          <p>{question}</p>
        </div>
      )}

      <textarea 
        placeholder="답변을 입력하세요"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />

      <button onClick={generateFeedback}>
        AI 피드백 받기
      </button>

      {feedback && (
        <div className="feedback-box">
          <div className="feedback-layout">
            {/* 왼쪽 이미지 */}
            <img
            src={jobImages[job]}
            alt="job"
            className="job-image"
            />
            {/* 오른쪽 피드백 */}
            <div className="feedback-text">
              <h3>AI 피드백</h3>
              <p>{feedback}</p>
              <h4>면접 점수 : {score}점</h4>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;