(() => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const stage = document.getElementById("stage");
  const progress = document.querySelector('[role="progressbar"]');
  const progressFill = document.getElementById("progressFill");
  const progressLabel = document.getElementById("progressLabel");
  const previous = document.getElementById("prevButton");
  const next = document.getElementById("nextButton");
  const fullscreen = document.getElementById("fullscreenButton");
  const navigation = document.getElementById("slideNavigation");
  const brandHome = document.querySelector(".brand");
  const practiceDays = Array.from(document.querySelectorAll(".practice-day"));
  const practiceCompletion = document.getElementById("practiceCompletion");
  const quizQuestion = document.getElementById("quizQuestion");
  const quizCounter = document.getElementById("quizCounter");
  const quizScoreLive = document.getElementById("quizScoreLive");
  const quizProgress = document.querySelector(".quiz-progress");
  const quizProgressFill = document.getElementById("quizProgressFill");
  const quizPrevious = document.getElementById("quizPrevious");
  const quizNext = document.getElementById("quizNext");
  const quizControls = document.getElementById("quizControls");
  const quizResult = document.getElementById("quizResult");
  const quizQuestions = [
    {
      prompt: "Hành động nào thể hiện sự chủ động trong học tập?",
      options: ["Chờ bạn nhắc mới làm bài", "Tự ôn bài và hỏi khi chưa hiểu", "Chỉ học phần mình đã biết"],
      correct: 1,
      explanation: "Tự giác học và chủ động hỏi giúp bạn chịu trách nhiệm với việc học của mình."
    },
    {
      prompt: "Chủ động được hiểu đúng nhất là gì?",
      options: ["Tự giác bắt tay vào việc, không chờ nhắc nhở", "Luôn làm mọi việc một mình", "Làm thật nhanh để xong trước"],
      correct: 0,
      explanation: "Chủ động là tự giác, tích cực; không có nghĩa là từ chối sự hỗ trợ."
    },
    {
      prompt: "Tự tin trong giao tiếp là...",
      options: ["Nói nhiều hơn tất cả mọi người", "Tin vào bản thân và mạnh dạn bày tỏ suy nghĩ", "Không bao giờ thay đổi ý kiến"],
      correct: 1,
      explanation: "Tự tin là tin vào giá trị bản thân, đồng thời biết lắng nghe và tôn trọng người khác."
    },
    {
      prompt: "Điều nào KHÔNG phải là tự tin?",
      options: ["Dám thử sức với bài tập khó", "Mạnh dạn phát biểu ý kiến", "Cho rằng mình luôn đúng và bỏ qua góp ý"],
      correct: 2,
      explanation: "Tự tin không đồng nghĩa với tự cho mình luôn đúng; góp ý giúp ta tiến bộ."
    },
    {
      prompt: "Vì sao chủ động có thể giúp ta tự tin hơn?",
      options: ["Vì ta có thêm kiến thức, kỹ năng và kinh nghiệm", "Vì ta không còn mắc lỗi", "Vì người khác sẽ luôn đồng ý với ta"],
      correct: 0,
      explanation: "Trải nghiệm và kỹ năng tích lũy giúp ta tin tưởng hơn vào khả năng của mình."
    },
    {
      prompt: "Khi muốn làm quen với bạn mới, cách nào phù hợp?",
      options: ["Chủ động chào hỏi và lắng nghe", "Đợi người khác bắt chuyện mãi", "Ngắt lời để kể về mình"],
      correct: 0,
      explanation: "Một lời chào thân thiện và sự lắng nghe là khởi đầu tốt cho kết nối."
    },
    {
      prompt: "Nếu trả lời chưa đúng trong lớp, bạn nên làm gì?",
      options: ["Không bao giờ phát biểu nữa", "Lắng nghe góp ý, sửa lại và thử tiếp", "Đổ lỗi cho người khác"],
      correct: 1,
      explanation: "Sai sót là cơ hội học hỏi; dám sửa và thử lại là biểu hiện của tự tin."
    },
    {
      prompt: "Chủ động và tự tin cùng giúp chúng ta...",
      options: ["Học hiệu quả, giao tiếp tốt và phát triển bản thân", "Không cần hợp tác với ai", "Tránh mọi thử thách"],
      correct: 0,
      explanation: "Hai phẩm chất bổ trợ nhau, giúp ta học tập, giao tiếp và phát triển tốt hơn."
    }
  ];
  let current = 0;
  let touchStartX = null;
  let quizIndex = 0;
  let quizAnswers = Array(quizQuestions.length).fill(null);
  let quizComplete = false;

  slides.forEach((slide, index) => {
    const slideIndex = slide.querySelector(".slide-index");
    if (slideIndex) {
      slideIndex.textContent = `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    }
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `Đến slide ${index + 1}: ${slide.getAttribute("aria-label").replace(/^Slide \d+: /, "")}`;
    button.addEventListener("click", () => showSlide(index));
    navigation.appendChild(button);
  });

  function showSlide(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === current;
      slide.classList.toggle("active", active);
      slide.setAttribute("aria-hidden", String(!active));
      if (active) slide.scrollTop = 0;
    });

    const number = current + 1;
    const label = `${String(number).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    progress.setAttribute("aria-valuemax", String(slides.length));
    progress.setAttribute("aria-valuenow", String(number));
    progressFill.style.width = `${(number / slides.length) * 100}%`;
    progressLabel.textContent = label;
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    navigation.children[current].setAttribute("aria-current", "step");
    Array.from(navigation.children).forEach((button, buttonIndex) => {
      if (buttonIndex !== current) button.removeAttribute("aria-current");
    });
    document.title = `${slides[current].getAttribute("aria-label").replace(/^Slide \d+: /, "")} | Chủ động & tự tin`;
  }

  function getQuizScore() {
    return quizAnswers.reduce((score, answer, index) => score + (answer === quizQuestions[index].correct ? 1 : 0), 0);
  }

  function renderQuiz(focusChoice = false) {
    const score = getQuizScore();
    quizScoreLive.textContent = `Đúng: ${score}${quizComplete ? ` / ${quizQuestions.length}` : ""}`;
    quizProgress.setAttribute("aria-valuenow", String(quizComplete ? quizQuestions.length : quizIndex + 1));
    quizProgressFill.style.width = `${((quizComplete ? quizQuestions.length : quizIndex + 1) / quizQuestions.length) * 100}%`;
    quizPrevious.disabled = quizIndex === 0;
    quizQuestion.replaceChildren();

    if (quizComplete) {
      quizCounter.textContent = "KẾT QUẢ";
      quizControls.hidden = true;
      quizQuestion.hidden = true;
      quizResult.hidden = false;
      quizResult.replaceChildren();

      const heading = document.createElement("h3");
      heading.className = "quiz-result-heading";
      heading.textContent = `Bạn đúng ${score} / ${quizQuestions.length} câu`;
      const message = document.createElement("p");
      message.className = "quiz-result-message";
      message.textContent = score >= 7
        ? "Xuất sắc! Bạn đã nắm rất vững nội dung bài học."
        : score >= 5
          ? "Tốt lắm! Hãy xem lại những câu chưa đúng để nhớ lâu hơn."
          : "Cảm ơn bạn đã thử sức. Xem lại bài rồi làm lại nhé!";
      const review = document.createElement("ol");
      review.className = "quiz-review";

      quizQuestions.forEach((question, index) => {
        const item = document.createElement("li");
        const correct = quizAnswers[index] === question.correct;
        item.className = correct ? "is-correct" : "needs-review";
        const status = correct ? "Đúng" : "Ôn lại";
        const answerText = question.options[question.correct];
        item.textContent = `Câu ${index + 1} · ${status}: ${answerText}`;
        review.appendChild(item);
      });

      const actions = document.createElement("div");
      actions.className = "quiz-result-actions";
      const retry = document.createElement("button");
      retry.className = "quiz-retry";
      retry.type = "button";
      retry.textContent = "↻ Làm lại bài";
      retry.addEventListener("click", () => {
        quizAnswers = Array(quizQuestions.length).fill(null);
        quizIndex = 0;
        quizComplete = false;
        renderQuiz();
      });
      const home = document.createElement("button");
      home.className = "quiz-home";
      home.type = "button";
      home.textContent = "Về slide đầu";
      home.addEventListener("click", () => showSlide(0));
      actions.append(retry, home);
      quizResult.append(heading, message, review, actions);
      return;
    }

    quizResult.hidden = true;
    quizQuestion.hidden = false;
    quizControls.hidden = false;
    const question = quizQuestions[quizIndex];
    quizCounter.textContent = `CÂU ${quizIndex + 1} / ${quizQuestions.length}`;

    const prompt = document.createElement("h3");
    prompt.className = "quiz-prompt";
    prompt.textContent = question.prompt;
    const options = document.createElement("div");
    options.className = "quiz-options";
    options.setAttribute("role", "group");
    options.setAttribute("aria-label", `Đáp án cho câu ${quizIndex + 1}`);

    question.options.forEach((option, optionIndex) => {
      const button = document.createElement("button");
      button.className = "quiz-option";
      button.type = "button";
      button.setAttribute("aria-pressed", String(quizAnswers[quizIndex] === optionIndex));
      const letter = document.createElement("span");
      letter.className = "quiz-option-letter";
      letter.textContent = String.fromCharCode(65 + optionIndex);
      const text = document.createElement("span");
      text.className = "quiz-option-text";
      text.textContent = option;
      button.append(letter, text);

      if (quizAnswers[quizIndex] !== null) {
        if (optionIndex === question.correct) button.classList.add("is-correct");
        if (optionIndex === quizAnswers[quizIndex] && optionIndex !== question.correct) button.classList.add("is-incorrect");
      }

      button.addEventListener("click", () => {
        quizAnswers[quizIndex] = optionIndex;
        renderQuiz(true);
      });
      options.appendChild(button);
    });

    quizQuestion.append(prompt, options);
    if (quizAnswers[quizIndex] !== null) {
      const feedback = document.createElement("p");
      const isCorrect = quizAnswers[quizIndex] === question.correct;
      feedback.className = `quiz-feedback${isCorrect ? " is-correct" : " is-incorrect"}`;
      feedback.setAttribute("aria-live", "polite");
      feedback.textContent = isCorrect
        ? `Chính xác! ${question.explanation}`
        : `Chưa đúng. Đáp án phù hợp là “${question.options[question.correct]}”. ${question.explanation}`;
      quizQuestion.appendChild(feedback);
    }

    quizNext.disabled = quizAnswers[quizIndex] === null;
    quizNext.textContent = quizIndex === quizQuestions.length - 1 ? "Xem kết quả →" : "Câu tiếp theo →";
    if (focusChoice && quizAnswers[quizIndex] !== null) {
      options.children[quizAnswers[quizIndex]].focus();
    }
  }

  document.querySelectorAll(".prompt-choices").forEach((group) => {
    const feedback = group.querySelector(".prompt-feedback");
    group.querySelectorAll(".prompt-choice").forEach((button) => {
      button.addEventListener("click", () => {
        const correct = button.dataset.correct === "true";
        group.querySelectorAll(".prompt-choice").forEach((choice) => {
          const selected = choice === button;
          choice.setAttribute("aria-pressed", String(selected));
          choice.classList.toggle("is-selected", selected);
          choice.classList.toggle("is-correct", selected && correct);
          choice.classList.toggle("is-incorrect", selected && !correct);
        });
        feedback.textContent = correct ? group.dataset.correctFeedback : group.dataset.tryFeedback;
        feedback.classList.toggle("is-correct", correct);
        feedback.classList.toggle("is-incorrect", !correct);
        feedback.hidden = false;
      });
    });
  });

  practiceDays.forEach((day) => {
    day.addEventListener("click", () => {
      const completed = day.getAttribute("aria-pressed") !== "true";
      day.setAttribute("aria-pressed", String(completed));
      day.classList.toggle("is-complete", completed);
      const count = practiceDays.filter((item) => item.getAttribute("aria-pressed") === "true").length;
      practiceCompletion.textContent = `Đã hoàn thành: ${count} / ${practiceDays.length} ngày`;
    });
  });

  quizPrevious.addEventListener("click", () => {
    if (quizIndex > 0) {
      quizIndex -= 1;
      renderQuiz();
    }
  });

  quizNext.addEventListener("click", () => {
    if (quizAnswers[quizIndex] === null) return;
    if (quizIndex === quizQuestions.length - 1) {
      quizComplete = true;
    } else {
      quizIndex += 1;
    }
    renderQuiz();
  });

  previous.addEventListener("click", () => showSlide(current - 1));
  next.addEventListener("click", () => showSlide(current + 1));
  brandHome.addEventListener("click", (event) => {
    event.preventDefault();
    showSlide(0);
  });
  document.getElementById("restartButton").addEventListener("click", () => showSlide(0));
  fullscreen.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (stage.requestFullscreen) {
        await stage.requestFullscreen();
      }
    } catch (error) {
      console.error("Không thể chuyển chế độ toàn màn hình:", error);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === " " && event.target instanceof Element && event.target.closest("button, a, summary")) return;
    if (event.key === "Escape" && document.fullscreenElement) {
      document.exitFullscreen().catch((error) => console.error("Không thể thoát toàn màn hình:", error));
      return;
    }
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (["ArrowRight", "PageDown", " "].includes(event.key)) {
      event.preventDefault();
      showSlide(current + 1);
    } else if (["ArrowLeft", "PageUp"].includes(event.key)) {
      event.preventDefault();
      showSlide(current - 1);
    } else if (event.key === "Home") {
      showSlide(0);
    } else if (event.key === "End") {
      showSlide(slides.length - 1);
    }
  });

  stage.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  stage.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 55) showSlide(current + (distance < 0 ? 1 : -1));
    touchStartX = null;
  }, { passive: true });

  renderQuiz();
  showSlide(0);
})();
