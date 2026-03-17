import { useState } from "react";
import { QuizQuestion } from "@/components/courses/CourseCard";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Trophy,
  RotateCcw,
  X,
  HelpCircle,
  Target,
  Clock,
} from "lucide-react";

interface QuizPlayerProps {
  title: string;
  questions: QuizQuestion[];
  passingScore: number;
  onClose: () => void;
}

type QuizState = "playing" | "review" | "results";

const QuizPlayer = ({ title, questions, passingScore, onClose }: QuizPlayerProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  );
  const [confirmedAnswers, setConfirmedAnswers] = useState<Set<number>>(new Set());
  const [quizState, setQuizState] = useState<QuizState>("playing");
  const [startTime] = useState(Date.now());
  const [endTime, setEndTime] = useState<number | null>(null);

  const currentQuestion = questions[currentIndex];
  const isAnswerSelected = selectedAnswers[currentIndex] !== null;
  const isConfirmed = confirmedAnswers.has(currentIndex);
  const selectedOption = selectedAnswers[currentIndex];

  const handleSelectOption = (optionIndex: number) => {
    if (isConfirmed) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentIndex] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleConfirm = () => {
    setConfirmedAnswers((prev) => new Set(prev).add(currentIndex));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleFinish = () => {
    setEndTime(Date.now());
    setQuizState("results");
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswers(new Array(questions.length).fill(null));
    setConfirmedAnswers(new Set());
    setQuizState("playing");
    setEndTime(null);
  };

  const correctCount = questions.reduce((count, q, i) => {
    return count + (selectedAnswers[i] === q.correctAnswer ? 1 : 0);
  }, 0);

  const scorePercent = Math.round((correctCount / questions.length) * 100);
  const passed = scorePercent >= passingScore;
  const allConfirmed = confirmedAnswers.size === questions.length;

  const elapsed = endTime ? Math.round((endTime - startTime) / 1000) : 0;
  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;

  // Results screen
  if (quizState === "results") {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-card rounded-2xl shadow-2xl max-w-lg w-full p-8 animate-scale-in max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
              passed 
                ? "bg-gradient-to-br from-emerald-100 to-emerald-50" 
                : "bg-gradient-to-br from-rose-100 to-rose-50"
            }`}>
              {passed ? (
                <Trophy className="w-10 h-10 text-emerald-600" />
              ) : (
                <Target className="w-10 h-10 text-rose-500" />
              )}
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-2">
              {passed ? "Congratulations! 🎉" : "Keep Practicing!"}
            </h2>
            <p className="text-muted-foreground">
              {passed 
                ? "You passed the quiz! Great job mastering this topic." 
                : `You need ${passingScore}% to pass. Review the material and try again.`
              }
            </p>
          </div>

          {/* Score */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center p-4 rounded-xl bg-muted/50">
              <p className={`text-3xl font-bold ${passed ? "text-emerald-600" : "text-rose-500"}`}>
                {scorePercent}%
              </p>
              <p className="text-xs text-muted-foreground mt-1">Score</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-muted/50">
              <p className="text-3xl font-bold text-foreground">
                {correctCount}/{questions.length}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Correct</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-muted/50">
              <p className="text-3xl font-bold text-foreground">
                {minutes}:{seconds.toString().padStart(2, "0")}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Time</p>
            </div>
          </div>

          {/* Question review */}
          <div className="space-y-2 mb-6">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Question Review
            </p>
            {questions.map((q, i) => {
              const isCorrect = selectedAnswers[i] === q.correctAnswer;
              return (
                <button
                  key={i}
                  onClick={() => {
                    setCurrentIndex(i);
                    setQuizState("review");
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors hover:bg-muted/60 ${
                    isCorrect ? "bg-emerald-50/50" : "bg-rose-50/50"
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />
                  )}
                  <span className="text-sm text-foreground truncate">
                    Q{i + 1}: {q.question}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 gap-2" onClick={handleRestart}>
              <RotateCcw className="w-4 h-4" />
              Retry Quiz
            </Button>
            <Button variant="accent" className="flex-1" onClick={onClose}>
              Done
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Review mode (from results)
  if (quizState === "review") {
    const isCorrect = selectedAnswers[currentIndex] === currentQuestion.correctAnswer;
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-card rounded-2xl shadow-2xl max-w-2xl w-full p-8 animate-fade-in max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm text-muted-foreground">
              Review — Question {currentIndex + 1} of {questions.length}
            </span>
            <button onClick={() => setQuizState("results")} className="text-muted-foreground hover:text-foreground">
              <X className="w-5 h-5" />
            </button>
          </div>

          <h3 className="text-lg font-semibold text-foreground mb-6">{currentQuestion.question}</h3>

          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, i) => {
              const isSelected = selectedAnswers[currentIndex] === i;
              const isCorrectOption = currentQuestion.correctAnswer === i;
              let borderColor = "border-border";
              let bgColor = "";
              if (isCorrectOption) {
                borderColor = "border-emerald-500";
                bgColor = "bg-emerald-50/50";
              } else if (isSelected && !isCorrectOption) {
                borderColor = "border-rose-500";
                bgColor = "bg-rose-50/50";
              }
              return (
                <div
                  key={i}
                  className={`flex items-center gap-3 p-4 rounded-xl border-2 ${borderColor} ${bgColor}`}
                >
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${
                    isCorrectOption
                      ? "bg-emerald-100 text-emerald-700"
                      : isSelected
                      ? "bg-rose-100 text-rose-700"
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-foreground">{option}</span>
                  {isCorrectOption && <CheckCircle2 className="w-5 h-5 text-emerald-600 ml-auto flex-shrink-0" />}
                  {isSelected && !isCorrectOption && <XCircle className="w-5 h-5 text-rose-500 ml-auto flex-shrink-0" />}
                </div>
              );
            })}
          </div>

          {/* Explanation */}
          <div className={`p-4 rounded-xl mb-6 ${isCorrect ? "bg-emerald-50 border border-emerald-200" : "bg-rose-50 border border-rose-200"}`}>
            <p className={`text-sm font-medium mb-1 ${isCorrect ? "text-emerald-700" : "text-rose-700"}`}>
              {isCorrect ? "✓ Correct!" : "✗ Incorrect"}
            </p>
            <p className="text-sm text-foreground/80">{currentQuestion.explanation}</p>
          </div>

          <div className="flex justify-between">
            <Button variant="outline" disabled={currentIndex === 0} onClick={handlePrev} className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Previous
            </Button>
            {currentIndex < questions.length - 1 ? (
              <Button variant="accent" onClick={handleNext} className="gap-2">
                Next <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button variant="accent" onClick={() => setQuizState("results")}>
                Back to Results
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Playing state
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl shadow-2xl max-w-2xl w-full animate-scale-in max-h-[90vh] flex flex-col">
        {/* Quiz Header */}
        <div className="p-6 border-b border-border flex items-center justify-between flex-shrink-0">
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">{title}</h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Question {currentIndex + 1} of {questions.length} • {passingScore}% to pass
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 pt-4 flex-shrink-0">
          <div className="flex gap-1.5">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? "bg-skill-cyan"
                    : confirmedAnswers.has(i)
                    ? selectedAnswers[i] === questions[i].correctAnswer
                      ? "bg-emerald-400"
                      : "bg-rose-400"
                    : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Question */}
        <div className="p-6 flex-1 overflow-y-auto">
          <div className="flex items-start gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-skill-cyan/10 text-skill-cyan flex items-center justify-center font-bold text-sm flex-shrink-0">
              {currentIndex + 1}
            </div>
            <h3 className="text-lg font-semibold text-foreground leading-relaxed">
              {currentQuestion.question}
            </h3>
          </div>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, i) => {
              const isSelected = selectedOption === i;
              const isCorrectOption = currentQuestion.correctAnswer === i;
              
              let borderStyle = "border-border hover:border-skill-cyan/50 hover:bg-skill-cyan/5 cursor-pointer";
              let labelStyle = "bg-muted text-muted-foreground";
              let iconEl = null;

              if (isConfirmed) {
                if (isCorrectOption) {
                  borderStyle = "border-emerald-500 bg-emerald-50/50";
                  labelStyle = "bg-emerald-100 text-emerald-700";
                  iconEl = <CheckCircle2 className="w-5 h-5 text-emerald-600 ml-auto flex-shrink-0" />;
                } else if (isSelected && !isCorrectOption) {
                  borderStyle = "border-rose-500 bg-rose-50/50";
                  labelStyle = "bg-rose-100 text-rose-700";
                  iconEl = <XCircle className="w-5 h-5 text-rose-500 ml-auto flex-shrink-0" />;
                } else {
                  borderStyle = "border-border opacity-60";
                }
              } else if (isSelected) {
                borderStyle = "border-skill-cyan bg-skill-cyan/5 cursor-pointer";
                labelStyle = "bg-skill-cyan/20 text-skill-cyan";
              }

              return (
                <button
                  key={i}
                  onClick={() => handleSelectOption(i)}
                  disabled={isConfirmed}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 text-left ${borderStyle}`}
                >
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 transition-colors ${labelStyle}`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-foreground flex-1">{option}</span>
                  {iconEl}
                </button>
              );
            })}
          </div>

          {/* Explanation after confirm */}
          {isConfirmed && (
            <div className={`p-4 rounded-xl animate-fade-in ${
              selectedOption === currentQuestion.correctAnswer
                ? "bg-emerald-50 border border-emerald-200"
                : "bg-rose-50 border border-rose-200"
            }`}>
              <p className={`text-sm font-medium mb-1 ${
                selectedOption === currentQuestion.correctAnswer ? "text-emerald-700" : "text-rose-700"
              }`}>
                {selectedOption === currentQuestion.correctAnswer ? "✓ Correct!" : "✗ Incorrect"}
              </p>
              <p className="text-sm text-foreground/80">{currentQuestion.explanation}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border flex items-center justify-between flex-shrink-0">
          <Button
            variant="outline"
            disabled={currentIndex === 0}
            onClick={handlePrev}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Previous
          </Button>

          <div className="flex gap-3">
            {!isConfirmed && (
              <Button
                variant="accent"
                disabled={!isAnswerSelected}
                onClick={handleConfirm}
              >
                Confirm Answer
              </Button>
            )}
            {isConfirmed && currentIndex < questions.length - 1 && (
              <Button variant="accent" onClick={handleNext} className="gap-2">
                Next <ArrowRight className="w-4 h-4" />
              </Button>
            )}
            {isConfirmed && currentIndex === questions.length - 1 && (
              <Button
                variant="cta"
                onClick={handleFinish}
                disabled={!allConfirmed}
                className="gap-2"
              >
                <Trophy className="w-4 h-4" />
                {allConfirmed ? "See Results" : `${confirmedAnswers.size}/${questions.length} Answered`}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizPlayer;
