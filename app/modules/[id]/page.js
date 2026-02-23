"use client";

import { useSession } from "next-auth/react";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";

function Stepper({ currentStep, totalSteps, onStepClick }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: "40px",
      gap: "12px",
      flexWrap: "wrap"
    }}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div key={index} style={{ display: "flex", alignItems: "center" }}>
          <div
            onClick={() => onStepClick(index)}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: index <= currentStep 
                ? "linear-gradient(135deg, var(--sunflower-gold) 0%, #ffa726 100%)"
                : "rgba(164, 169, 173, 0.2)",
              border: index === currentStep 
                ? "3px solid var(--sunflower-gold)"
                : "2px solid rgba(164, 169, 173, 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: index <= currentStep ? "var(--midnight-violet)" : "var(--cool-steel)",
              fontWeight: "700",
              fontSize: "16px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: index === currentStep 
                ? "0 0 20px rgba(255, 186, 73, 0.5), 0 4px 12px rgba(0, 0, 0, 0.3)"
                : index <= currentStep
                  ? "0 2px 8px rgba(0, 0, 0, 0.3)"
                  : "none",
              transform: index === currentStep ? "scale(1.1)" : "scale(1)"
            }}
          >
            {index < currentStep ? "✓" : index + 1}
          </div>
          {index < totalSteps - 1 && (
            <div style={{
              width: "40px",
              height: "3px",
              background: index < currentStep 
                ? "var(--sunflower-gold)"
                : "rgba(164, 169, 173, 0.2)",
              transition: "all 0.3s ease"
            }} />
          )}
        </div>
      ))}
    </div>
  );
}

const moduleData = {
  1: {
    title: "Strong Passwords",
    manual: `# Strong Passwords: Why They Matter in the Workplace

## Introduction
In today's digital workplace, passwords are the first line of defense against cyber threats. Every employee uses passwords to access emails, company systems, cloud storage, and sensitive data. A weak password can give attackers easy access, while a strong password helps protect both the organization and its employees.

## Why Strong Passwords Are Important
Cyber attackers often try to break into systems using stolen or guessed passwords. If one account is compromised, it can lead to data leaks, financial loss, system downtime, and damage to the company's reputation. Strong passwords reduce the risk of unauthorized access and help maintain a secure working environment.

## Risks of Weak Passwords
Using simple or common passwords can be dangerous. Weak passwords can be:
- Easily guessed (like 123456, password, or names)
- Cracked using automated tools
- Reused across multiple accounts, increasing risk

If an attacker gains access to one system, they may move to other company systems using the same credentials.

## Characteristics of a Strong Password
A strong password should:
- Be at least 12 characters long
- Include uppercase letters, lowercase letters, numbers, and symbols
- Avoid personal information such as names, birthdays, or employee IDs
- Be unique for each work-related account

**Example:**
❌ Weak: office123
✅ Strong: O#f9!Work_27

## Best Practices for Employees
- Never share your password with anyone
- Do not reuse work passwords on personal websites
- Change passwords regularly or when prompted
- Use a password manager if approved by the organization
- Always log out from shared or public systems

## Conclusion
Strong passwords play a crucial role in protecting workplace systems and data. Every employee is responsible for maintaining password security. By creating and using strong passwords, employees help prevent cyber attacks and contribute to a safer and more secure organization.`,
    quiz: [
      {
        question: "Why are strong passwords important in the workplace?",
        options: [
          "They make login slower",
          "They protect company systems and data",
          "They help remember usernames"
        ],
        correct: 1
      },
      {
        question: "Which of the following is an example of a weak password?",
        options: [
          "O#f9!Work_27",
          "MyOffice@2025",
          "123456"
        ],
        correct: 2
      },
      {
        question: "What can happen if an employee uses the same password everywhere?",
        options: [
          "It saves time",
          "It increases security",
          "It increases the risk if one account is hacked"
        ],
        correct: 2
      },
      {
        question: "Which feature makes a password strong?",
        options: [
          "Using your name",
          "Using only numbers",
          "Using letters, numbers, and symbols"
        ],
        correct: 2
      },
      {
        question: "What should an employee do with their work password?",
        options: [
          "Share it with teammates if needed",
          "Keep it private and not share it",
          "Write it on a sticky note"
        ],
        correct: 1
      },
      {
        question: "When should an employee change their password?",
        options: [
          "Only when they forget it",
          "When asked by the system or if security is at risk",
          "Never change it"
        ],
        correct: 1
      }
    ]
  },
  2: {
    title: "Email Phishing & Smishing",
    manual: `# Email Phishing & Smishing: Staying Safe at the Workplace

## Introduction
Email phishing and smishing are common cyber attacks used to trick employees into sharing sensitive information or clicking harmful links. These attacks look genuine and often appear to come from trusted sources such as managers, banks, delivery services, or IT teams. Awareness is the key to preventing such threats in the workplace.

## What is Email Phishing?
Email phishing is a cyber attack where fake emails are sent to employees pretending to be from a trusted organization. These emails usually ask the user to click a link, download an attachment, or provide login details.

Common phishing emails may:
- Ask to "verify" account details
- Create urgency such as "Your account will be blocked"
- Contain suspicious links or attachments

## What is Smishing?
Smishing is phishing done through SMS or mobile messages. These messages often contain fake alerts about deliveries, bank transactions, or offers, asking users to click a link or reply with personal information.

**Example messages:**
"Your package is delayed. Click here to track"
"Your bank account is locked. Update now"

## Why Phishing & Smishing Are Dangerous
If an employee clicks on a malicious link or shares information, attackers can:
- Steal login credentials
- Access company systems
- Install malware
- Cause financial and data loss

Even one careless click can put the entire organization at risk.

## Common Warning Signs
Employees should be alert if a message:
- Comes from an unknown or suspicious sender
- Has spelling or grammar mistakes
- Creates panic or urgency
- Asks for passwords, OTPs, or personal details
- Contains shortened or unfamiliar links

## Best Practices for Employees
- Do not click links from unknown emails or messages
- Never share passwords or OTPs via email or SMS
- Verify requests by contacting the sender through official channels
- Report suspicious emails or messages to the IT/security team
- Delete phishing or smishing messages immediately

## Conclusion
Email phishing and smishing attacks rely on human error rather than technical flaws. By staying alert and following safe practices, employees can prevent cyber attacks and help maintain a secure workplace environment.`,
    quiz: [
      {
        question: "What is email phishing?",
        options: [
          "Sending official company emails",
          "Fake emails pretending to be from trusted sources",
          "Emailing only promotional offers"
        ],
        correct: 1
      },
      {
        question: "What does smishing mainly use to attack users?",
        options: [
          "Phone calls",
          "Emails",
          "SMS or mobile messages"
        ],
        correct: 2
      },
      {
        question: "Which of the following is a common sign of phishing or smishing?",
        options: [
          "Clear sender identity",
          "Urgent messages asking for immediate action",
          "Company logo in the email"
        ],
        correct: 1
      },
      {
        question: "What should an employee do if they receive a suspicious link?",
        options: [
          "Click it to check",
          "Ignore and report it to IT/security team",
          "Forward it to colleagues"
        ],
        correct: 1
      },
      {
        question: "Which information should never be shared via email or SMS?",
        options: [
          "Office address",
          "Passwords or OTPs",
          "Company holiday list"
        ],
        correct: 1
      },
      {
        question: "Why are phishing and smishing dangerous to organizations?",
        options: [
          "They slow down internet speed",
          "They can lead to data theft and system access",
          "They increase email traffic"
        ],
        correct: 1
      }
    ]
  },
  3: {
    title: "Ransomware Attacks & Fake Websites",
    manual: `# Ransomware Attacks & Fake Websites: Staying Alert at Work

## Introduction
Cyber attackers often target employees through deceptive emails, attachments, and fake websites. Two common threats in the workplace are ransomware attacks and fake websites (URL spoofing). Understanding how these attacks work and how to respond quickly can greatly reduce damage to company systems and data.

## What is a Ransomware Attack?
Ransomware is a type of malicious software that locks or encrypts files on a system and demands payment to restore access. It usually spreads when an employee clicks on a malicious email attachment or link.

**What Happens During an Attack:**
- Files start encrypting without permission
- File names or extensions may change
- A ransom message appears demanding payment

Once ransomware spreads, it can affect shared drives and other connected systems.

## Correct Response to a Ransomware Attack
Quick action is critical. Employees should:
- Disconnect the system immediately from the network
- Inform the IT/security team at once
- Avoid paying the ransom, as it does not guarantee recovery

The faster the response, the less data is damaged.

## What Are Fake Websites & URL Spoofing?
Fake websites are designed to look like trusted sites such as Gmail, Microsoft, or company login pages. Attackers use these websites to steal usernames and passwords.

URL spoofing tricks users by using similar-looking web addresses or slight spelling changes.

**Example:**
❌ micros0ft-login.com
✅ microsoft.com

## How to Identify Fake Websites
Before entering login details, employees should:
- Check if the website uses HTTPS
- Look carefully for spelling mistakes in the URL
- Verify the domain name, not just the logo
- Avoid clicking links from unknown emails or messages

If something looks unusual, it is safer to stop and verify.

## Best Practices for Employees
- Do not open unexpected attachments
- Always verify website URLs before logging in
- Report suspicious emails or websites to IT
- Act quickly if a system behaves abnormally

## Conclusion
Ransomware attacks and fake websites rely on human mistakes rather than technical flaws. Awareness, careful checking, and fast response can prevent major losses. Every employee plays an important role in keeping the workplace secure.`,
    quiz: [
      {
        question: "How does a ransomware attack usually start?",
        options: [
          "By updating software",
          "By clicking a malicious email attachment or link",
          "By logging out of the system"
        ],
        correct: 1
      },
      {
        question: "What is the first action an employee should take if files start encrypting suddenly?",
        options: [
          "Pay the ransom immediately",
          "Disconnect the system from the network",
          "Ignore and continue working"
        ],
        correct: 1
      },
      {
        question: "Why should employees avoid paying the ransom?",
        options: [
          "It guarantees file recovery",
          "It may not restore files and encourages attackers",
          "It speeds up system recovery"
        ],
        correct: 1
      },
      {
        question: "What is URL spoofing?",
        options: [
          "Speeding up website loading",
          "Creating fake websites that look like real ones",
          "Encrypting website data"
        ],
        correct: 1
      },
      {
        question: "Which sign helps identify a fake website?",
        options: [
          "Professional-looking logo",
          "Slight spelling mistakes in the website URL",
          "Fast page loading"
        ],
        correct: 1
      },
      {
        question: "What should an employee do before entering login details on a website?",
        options: [
          "Check HTTPS and verify the domain name",
          "Trust the email link completely",
          "Ignore the browser address bar"
        ],
        correct: 0
      }
    ]
  }
};

export default function ModulePage() {
  const { data: session } = useSession();
  const router = useRouter();
  const params = useParams();
  const moduleId = parseInt(params.id);
  
  const [currentStep, setCurrentStep] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showSimulation, setShowSimulation] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const module = moduleData[moduleId];
  
  // Parse manual into sections
  const sections = module?.manual ? module.manual.split('## ').filter(s => s.trim()).map((section, idx) => {
    const lines = section.split('\n');
    const title = lines[0].replace('# ', '').trim();
    const content = lines.slice(1).join('\n').trim();
    return { title, content };
  }) : [];

  useEffect(() => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    // Check if module is already completed
    fetch("/api/profile")
      .then(res => res.json())
      .then(data => {
        const moduleMap = {
          "Strong Passwords": 1,
          "Email Phishing & Smishing": 2,
          "Ransomware Attacks & Fake Websites": 3
        };
        const completed = data.quizHistory?.some(quiz => 
          moduleMap[quiz.moduleName] === moduleId
        );
        
        if (completed) {
          setIsCompleted(true);
          // Show alert and redirect back to modules page
          alert("This module has already been completed and is now locked.");
          router.push("/modules");
        } else {
          setIsLoading(false);
        }
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, [session, router, moduleId]);

  const handleStepClick = (step) => {
    setCurrentStep(step);
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleNextStep = () => {
    if (currentStep < sections.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleStartSimulation = () => {
    setShowSimulation(true);
  };

  const handleStartQuiz = () => {
    setShowQuiz(true);
    setShowSimulation(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  const handleAnswerSelect = (index) => {
    if (!showAnswer) {
      setSelectedAnswer(index);
    }
  };

  const handleCheckAnswer = () => {
    setShowAnswer(true);
  };

  const handleNext = () => {
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);
    
    if (currentQuestion < module.quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowAnswer(false);
    } else {
      const finalScore = newAnswers.reduce((acc, answer, idx) => {
        return acc + (answer === module.quiz[idx].correct ? 1 : 0);
      }, 0);
      setScore(finalScore);
      submitQuiz(finalScore);
      setShowResult(true);
    }
  };

  const submitQuiz = async (finalScore) => {
    await fetch("/api/quiz/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        moduleId,
        moduleName: module.title,
        score: finalScore,
        totalQuestions: module.quiz.length
      })
    });
  };

  if (!session || !module || isLoading) return null;

  if (showSimulation) {
    return (
      <div className="container" style={{ paddingTop: "40px" }}>
        <div style={{ 
          padding: "28px",
          background: "rgba(35, 0, 30, 0.85)",
          borderRadius: "18px",
          border: "3px solid rgba(255, 186, 73, 0.4)",
          backdropFilter: "blur(25px)",
          boxShadow: "0 6px 30px rgba(0, 0, 0, 0.5), 0 0 50px rgba(255, 186, 73, 0.15)"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
            <h2 style={{ 
              color: "#ffffff",
              fontSize: "24px",
              fontWeight: "700",
              textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)"
            }}>
              Interactive Simulation
            </h2>
            <button 
              className="btn btn-primary"
              onClick={handleStartQuiz}
            >
              Continue to Quiz →
            </button>
          </div>
          
          <div style={{ width: "100%", height: "80vh", background: "#000", borderRadius: "12px", overflow: "hidden", border: "2px solid rgba(255, 186, 73, 0.3)" }}>
            <iframe
              src="/unity/index.html"
              title="Unity Simulation"
              style={{
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="container" style={{ paddingTop: "40px" }}>
        <div style={{ 
          maxWidth: "650px", 
          margin: "0 auto", 
          textAlign: "center",
          padding: "50px 45px",
          background: "rgba(35, 0, 30, 0.85)",
          borderRadius: "18px",
          border: "3px solid rgba(255, 186, 73, 0.4)",
          backdropFilter: "blur(25px)",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6), 0 0 60px rgba(255, 186, 73, 0.15)"
        }}>
          <h1 style={{ 
            color: "#ffffff", 
            marginBottom: "24px",
            fontSize: "36px",
            fontWeight: "700",
            textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)"
          }}>
            Quiz Complete!
          </h1>
          <div style={{ 
            fontSize: "80px", 
            marginBottom: "28px",
            filter: "drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5))"
          }}>
            {score === module.quiz.length ? "🎉" : score >= module.quiz.length / 2 ? "👍" : "📚"}
          </div>
          <h2 style={{ 
            color: score === module.quiz.length ? "var(--light-sea-green)" : score >= module.quiz.length / 2 ? "var(--sunflower-gold)" : "var(--vibrant-coral)", 
            marginBottom: "36px",
            fontSize: "32px",
            fontWeight: "700",
            textShadow: "0 0 20px currentColor"
          }}>
            Your Score: {score} / {module.quiz.length}
          </h2>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center" }}>
            <Link href="/modules">
              <button className="btn btn-primary">Back to Modules</button>
            </Link>
            <Link href="/profile">
              <button className="btn" style={{ 
                background: "rgba(32, 163, 158, 0.15)", 
                border: "2px solid var(--light-sea-green)", 
                color: "var(--light-sea-green)",
                fontWeight: "700"
              }}>
                View Profile
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (showQuiz) {
    const question = module.quiz[currentQuestion];
    
    return (
      <div className="container" style={{ paddingTop: "40px" }}>
        <div style={{ 
          maxWidth: "750px", 
          margin: "0 auto",
          padding: "44px",
          background: "rgba(35, 0, 30, 0.85)",
          borderRadius: "18px",
          border: "3px solid rgba(255, 186, 73, 0.4)",
          backdropFilter: "blur(25px)",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6), 0 0 60px rgba(255, 186, 73, 0.15)"
        }}>
          <div style={{ 
            marginBottom: "24px", 
            color: "var(--cool-steel)",
            fontSize: "14px",
            fontWeight: "700",
            letterSpacing: "1px"
          }}>
            Question {currentQuestion + 1} of {module.quiz.length}
          </div>
          
          <h2 style={{ 
            color: "#ffffff", 
            marginBottom: "36px",
            fontSize: "24px",
            lineHeight: "1.5",
            fontWeight: "700",
            textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)"
          }}>
            {question.question}
          </h2>
          
          <div style={{ marginBottom: "36px" }}>
            {question.options.map((option, index) => {
              const isCorrect = index === question.correct;
              const isSelected = selectedAnswer === index;
              const showCorrect = showAnswer && isCorrect;
              const showIncorrect = showAnswer && isSelected && !isCorrect;
              
              return (
                <div
                  key={index}
                  className={`quiz-option ${isSelected ? "selected" : ""} ${showCorrect ? "correct" : ""} ${showIncorrect ? "incorrect" : ""}`}
                  onClick={() => handleAnswerSelect(index)}
                  style={{
                    color: "#ffffff",
                    fontSize: "16px",
                    fontWeight: isSelected ? "700" : "500",
                    cursor: showAnswer ? "not-allowed" : "pointer",
                    opacity: showAnswer && !isCorrect && !isSelected ? 0.5 : 1,
                    position: "relative"
                  }}
                >
                  <strong style={{ color: showCorrect ? "var(--light-sea-green)" : showIncorrect ? "var(--vibrant-coral)" : "var(--sunflower-gold)" }}>
                    {String.fromCharCode(65 + index)}.
                  </strong> {option}
                  {showCorrect && (
                    <span style={{
                      position: "absolute",
                      right: "20px",
                      fontSize: "24px"
                    }}>✓</span>
                  )}
                  {showIncorrect && (
                    <span style={{
                      position: "absolute",
                      right: "20px",
                      fontSize: "24px"
                    }}>✗</span>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: "14px", justifyContent: "center" }}>
            {!showAnswer ? (
              <button
                className="btn"
                onClick={handleCheckAnswer}
                disabled={selectedAnswer === null}
                style={{ 
                  opacity: selectedAnswer === null ? 0.5 : 1,
                  cursor: selectedAnswer === null ? "not-allowed" : "pointer",
                  fontSize: "16px",
                  padding: "16px 32px",
                  background: "rgba(255, 186, 73, 0.15)",
                  border: "2px solid var(--sunflower-gold)",
                  color: "var(--sunflower-gold)",
                  fontWeight: "700"
                }}
              >
                Check Answer 🔍
              </button>
            ) : (
              <button
                className="btn btn-primary"
                onClick={handleNext}
                style={{ 
                  fontSize: "16px",
                  padding: "16px 32px"
                }}
              >
                {currentQuestion < module.quiz.length - 1 ? "Next Question →" : "Submit Quiz ✓"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: "40px" }}>
      <Link href="/modules">
        <button className="btn" style={{ 
          marginBottom: "24px", 
          background: "rgba(255, 186, 73, 0.15)", 
          color: "var(--sunflower-gold)",
          border: "2px solid var(--sunflower-gold)",
          fontWeight: "700"
        }}>
          ← Back to Modules
        </button>
      </Link>

      <div style={{
        padding: "50px",
        background: "rgba(35, 0, 30, 0.85)",
        borderRadius: "18px",
        border: "3px solid rgba(255, 186, 73, 0.4)",
        backdropFilter: "blur(25px)",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6), 0 0 60px rgba(255, 186, 73, 0.15)"
      }}>
        <h1 style={{ 
          color: "#ffffff", 
          marginBottom: "36px",
          fontSize: "36px",
          fontWeight: "700",
          textShadow: "0 0 25px rgba(255, 186, 73, 0.5), 0 2px 4px rgba(0, 0, 0, 0.5)",
          textAlign: "center"
        }}>
          {module.title}
        </h1>
        
        {/* Stepper */}
        <Stepper 
          currentStep={currentStep} 
          totalSteps={sections.length} 
          onStepClick={handleStepClick}
        />

        {/* Current Section Content */}
        <div style={{
          minHeight: "400px",
          position: "relative"
        }}>
          {sections.map((section, index) => (
            <div
              key={index}
              style={{
                position: index === currentStep ? "relative" : "absolute",
                opacity: index === currentStep ? 1 : 0,
                transform: index === currentStep ? "translateX(0)" : "translateX(30px)",
                transition: "all 0.5s ease",
                pointerEvents: index === currentStep ? "auto" : "none",
                width: "100%"
              }}
            >
              <h2 style={{ 
                color: "var(--sunflower-gold)", 
                fontSize: "28px",
                fontWeight: "700",
                marginBottom: "24px",
                textShadow: "0 0 20px rgba(255, 186, 73, 0.4), 0 2px 4px rgba(0, 0, 0, 0.5)"
              }}>
                {section.title}
              </h2>
              
              <div style={{
                color: "#e8e8e8",
                fontSize: "16px",
                lineHeight: "1.9"
              }}>
                {section.content.split('\n').map((line, i) => {
                  if (line.startsWith('- ')) {
                    return (
                      <li key={i} style={{ 
                        marginLeft: "24px", 
                        marginBottom: "10px",
                        color: "#e8e8e8"
                      }}>
                        {line.slice(2)}
                      </li>
                    );
                  } else if (line.includes('❌') || line.includes('✅')) {
                    return (
                      <p key={i} style={{ 
                        marginBottom: "12px", 
                        fontFamily: "monospace", 
                        background: "rgba(255, 186, 73, 0.1)", 
                        padding: "12px 16px", 
                        borderRadius: "8px",
                        border: "2px solid rgba(255, 186, 73, 0.3)",
                        color: "#ffffff",
                        fontSize: "15px"
                      }}>
                        {line}
                      </p>
                    );
                  } else if (line.startsWith('**') && line.endsWith('**')) {
                    return (
                      <p key={i} style={{ 
                        marginBottom: "12px",
                        marginTop: "20px",
                        color: "var(--sunflower-gold)",
                        fontWeight: "700",
                        fontSize: "17px"
                      }}>
                        {line.replace(/\*\*/g, '')}
                      </p>
                    );
                  } else if (line.trim()) {
                    return (
                      <p key={i} style={{ 
                        marginBottom: "16px",
                        color: "#e8e8e8"
                      }}>
                        {line}
                      </p>
                    );
                  }
                  return <br key={i} />;
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "40px",
          paddingTop: "30px",
          borderTop: "2px solid rgba(255, 186, 73, 0.2)"
        }}>
          <button 
            className="btn" 
            onClick={handlePrevious}
            disabled={currentStep === 0}
            style={{ 
              fontSize: "16px", 
              padding: "14px 28px",
              background: currentStep === 0 ? "rgba(164, 169, 173, 0.1)" : "rgba(164, 169, 173, 0.2)",
              border: "2px solid var(--cool-steel)",
              color: "var(--cool-steel)",
              fontWeight: "700",
              opacity: currentStep === 0 ? 0.5 : 1,
              cursor: currentStep === 0 ? "not-allowed" : "pointer"
            }}
          >
            ← Previous
          </button>

          <div style={{
            color: "var(--cool-steel)",
            fontSize: "14px",
            fontWeight: "700",
            fontFamily: "monospace"
          }}>
            {currentStep + 1} / {sections.length}
          </div>

          {currentStep < sections.length - 1 ? (
            <button 
              className="btn" 
              onClick={handleNextStep}
              style={{ 
                fontSize: "16px", 
                padding: "14px 28px",
                background: "rgba(255, 186, 73, 0.15)",
                border: "2px solid var(--sunflower-gold)",
                color: "var(--sunflower-gold)",
                fontWeight: "700"
              }}
            >
              Next →
            </button>
          ) : (
            <button 
              className="btn btn-primary" 
              onClick={handleStartSimulation}
              style={{ fontSize: "16px", padding: "14px 28px" }}
            >
              Start Simulation 🎮
            </button>
          )}
        </div>

        {/* Skip to Quiz Button */}
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button 
            className="btn" 
            onClick={handleStartQuiz}
            style={{ 
              fontSize: "14px", 
              padding: "12px 24px",
              background: "rgba(32, 163, 158, 0.15)",
              border: "2px solid var(--light-sea-green)",
              color: "var(--light-sea-green)",
              fontWeight: "700"
            }}
          >
            Skip to Quiz →
          </button>
        </div>
      </div>
    </div>
  );
}
