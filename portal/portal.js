(function () {
  "use strict";

  const FALLBACK_QUIZZES = {
    pretest: {
      questions: [
        {
          question: "Who discovered superconductivity in Mercury at 4.15 K in 1911?",
          options: ["Michael Faraday", "Heike Kamerlingh Onnes", "Walther Meissner", "John Bardeen"],
          correctAnswer: 1,
          explanation: "Heike Kamerlingh Onnes discovered superconductivity in 1911 while cooling Mercury with liquid helium."
        },
        {
          question: "What happens to the DC electrical resistance of a superconductor when cooled below its critical temperature Tc?",
          options: ["It increases exponentially", "It drops abruptly to zero", "It equals that of silicon", "It oscillates at 50 Hz"],
          correctAnswer: 1,
          explanation: "Below Tc (and below critical field Bc), Cooper pairs flow with strictly zero DC electrical resistance."
        },
        {
          question: "What does the Meissner–Ochsenfeld effect describe?",
          options: [
            "Emission of X-rays at high voltage",
            "Active expulsion of magnetic flux from the interior of a superconductor below Tc",
            "Heating of a copper wire carrying AC current",
            "Attraction of paramagnetic salts to a magnet"
          ],
          correctAnswer: 1,
          explanation: "The Meissner effect is the expulsion of magnetic field lines from a superconductor, making B_int = 0."
        },
        {
          question: "What is the magnetic susceptibility χ of an ideal superconductor in the Meissner state?",
          options: ["+1", "0", "-1", "+1000"],
          correctAnswer: 2,
          explanation: "Because B = μ0(H + M) = 0, M = -H and therefore χ = M/H = -1 (perfect diamagnetism)."
        },
        {
          question: "Which cryogenic liquid is sufficient to cool High-Tc YBCO (Tc ≈ 92 K) into the superconducting state?",
          options: ["Boiling water (373 K)", "Liquid Nitrogen (77 K)", "Room-temperature oil (295 K)", "Liquid Gallium (303 K)"],
          correctAnswer: 1,
          explanation: "Liquid nitrogen boils at 77 K, which is well below YBCO's critical temperature of 92 K."
        },
        {
          question: "What are the bound electron pairs responsible for conventional superconductivity in BCS theory called?",
          options: ["Lorentz dipoles", "Cooper pairs", "Hall carriers", "Fermi ions"],
          correctAnswer: 1,
          explanation: "In BCS theory, phonon-mediated attraction binds two electrons of opposite momentum and spin into a Cooper pair."
        },
        {
          question: "How does a superconductor differ from a hypothetical 'perfect conductor' (ρ = 0 only) when cooled in an external magnetic field?",
          options: [
            "A perfect conductor traps the magnetic flux, whereas a superconductor actively expels it",
            "Both trap the magnetic flux permanently",
            "A superconductor melts at 4 K",
            "There is no difference between them"
          ],
          correctAnswer: 0,
          explanation: "A perfect conductor resists changes in flux (trapping field-cooled flux), while a true superconductor expels flux via the Meissner effect."
        },
        {
          question: "Which parameter specifies the exponential decay length of a magnetic field entering a superconductor's surface?",
          options: ["Verdet constant", "London penetration depth (λL)", "Planck length", "Debye temperature"],
          correctAnswer: 1,
          explanation: "According to the London equation, magnetic field decays inside the surface as B(x) = B0 exp(-x/λL)."
        },
        {
          question: "In Type-I superconductors, how does the critical magnetic field Bc(T) change as temperature T increases toward Tc?",
          options: [
            "It increases toward infinity",
            "It decreases parabolically and reaches zero at T = Tc",
            "It stays constant for all T",
            "It reverses sign at Tc/2"
          ],
          correctAnswer: 1,
          explanation: "Critical field obeys Bc(T) = Bc(0)[1 - (T/Tc)²], dropping to zero at T = Tc."
        },
        {
          question: "Which physical phenomenon allows a permanent magnet to float stably above a cooled YBCO pellet?",
          options: [
            "Electrostatic friction",
            "Meissner screening repulsion combined with Type-II flux pinning",
            "Archimedes air buoyancy",
            "Thermal convection"
          ],
          correctAnswer: 1,
          explanation: "Repulsive screening currents provide lift while pinned Abrikosov flux vortices lock the magnet stably in 3D space."
        }
      ]
    },
    posttest: {
      questions: [
        {
          question: "For Lead (Pb) with Tc = 7.19 K and Bc(0) = 0.080 T, what is the approximate critical magnetic field Bc at T = 4.2 K?",
          options: ["0.027 T", "0.053 T", "0.080 T", "0.120 T"],
          correctAnswer: 1,
          explanation: "Using Bc(T) = Bc(0)[1 - (T/Tc)²] = 0.080 × [1 - (4.2/7.19)²] ≈ 0.053 T."
        },
        {
          question: "How many critical magnetic fields characterize a Type-II superconductor such as Niobium or YBCO?",
          options: ["One critical field (Bc)", "Two critical fields (lower Bc1 and upper Bc2)", "Zero critical fields", "Four critical temperatures"],
          correctAnswer: 1,
          explanation: "Type-II superconductors exhibit a Meissner phase below Bc1, a Mixed Vortex phase between Bc1 and Bc2, and a Normal phase above Bc2."
        },
        {
          question: "In the Mixed (Shubnikov) state between Bc1 and Bc2 of a Type-II superconductor, how does magnetic flux penetrate the material?",
          options: [
            "Uniformly everywhere without screening currents",
            "In discrete quantized flux vortices (each carrying Φ0 = h / 2e)",
            "Only along the outer perimeter",
            "By converting the crystal into liquid"
          ],
          correctAnswer: 1,
          explanation: "Magnetic flux enters Type-II superconductors in quantized Abrikosov vortices carrying Φ0 = h/(2e) ≈ 2.07×10⁻¹⁵ Wb."
        },
        {
          question: "What happens to the London penetration depth λL(T) as temperature T approaches Tc from below?",
          options: [
            "It shrinks to zero",
            "It diverges toward infinity as [1 - (T/Tc)⁴]^(-1/2)",
            "It remains fixed at 1 nm",
            "It becomes negative"
          ],
          correctAnswer: 1,
          explanation: "As superfluid density ns(T) vanishes near Tc, λL(T) diverges, allowing full field penetration."
        },
        {
          question: "If a Type-I Mercury sample (Tc = 4.15 K) is cooled in a constant magnetic field of 0.020 T from 10 K down to 2.0 K, what happens when it crosses below Tc?",
          options: [
            "It traps 0.020 T permanently inside",
            "It expels the 0.020 T flux from its bulk (Meissner effect) because 0.020 T < Bc(2 K)",
            "Its resistance increases 10x",
            "It becomes ferromagnetic"
          ],
          correctAnswer: 1,
          explanation: "Because Bc(2 K) ≈ 0.031 T > 0.020 T, the field-cooled sample actively expels internal flux upon entering the Meissner phase."
        },
        {
          question: "Why are Type-II superconductors (like NbTi, Nb3Sn, and YBCO) essential for high-field MRI and particle accelerator magnets rather than Type-I materials?",
          options: [
            "Type-I materials have very low Bc (typically < 0.1 T), whereas Type-II materials sustain zero resistance up to very high Bc2",
            "Type-II materials work at 1000°C",
            "Type-I materials are electrical insulators",
            "Type-II materials have zero mass"
          ],
          correctAnswer: 0,
          explanation: "Type-II superconductors possess huge upper critical fields Bc2 while maintaining zero DC resistance via vortex pinning."
        },
        {
          question: "On an M vs. H magnetization curve of a Type-I superconductor, what occurs immediately at H = Hc?",
          options: [
            "Gradual linear decay to zero at Hc2",
            "A sharp discontinuous drop of diamagnetic magnetization M to ~0",
            "M doubles in magnitude",
            "M switches to +H"
          ],
          correctAnswer: 1,
          explanation: "Type-I superconductors undergo a first-order transition at Hc, abruptly losing diamagnetic screening."
        },
        {
          question: "What distinguishes a normal metal like Copper from a superconductor as T approaches 0 K?",
          options: [
            "Copper retains a finite residual resistance R0 due to impurities, while a superconductor drops strictly to R = 0",
            "Copper exhibits the Meissner effect at 4 K",
            "Copper becomes a Type-II vortex lattice",
            "Both have identical R = 0 below 10 K"
          ],
          correctAnswer: 0,
          explanation: "Normal metals saturate at residual resistance R0 > 0 at 0 K and do not expel magnetic flux."
        },
        {
          question: "Which condition defines a Type-II superconductor in Ginzburg–Landau theory (in terms of κ = λL / ξ)?",
          options: ["κ < 1 / √2", "κ > 1 / √2", "κ = 0", "λL = 0"],
          correctAnswer: 1,
          explanation: "When κ = λL / ξ > 1/√2, surface energy between normal and superconducting domains is negative, favoring Abrikosov vortex formation."
        },
        {
          question: "During 3D magnetic levitation above a liquid-nitrogen-cooled YBCO pellet, what causes the levitated magnet to drop onto the pellet as it warms up?",
          options: [
            "The magnet loses all magnetization at 92 K",
            "YBCO warms past Tc (92 K), destroying screening supercurrents and flux pinning",
            "Gravity doubles at 92 K",
            "Air pressure pushes it down"
          ],
          correctAnswer: 1,
          explanation: "Above Tc = 92 K, YBCO transitions to the normal state, screening currents decay, and magnetic flux passes freely through the pellet."
        }
      ]
    }
  };

  const navLinks = document.querySelectorAll(".vl-nav-link");
  const sections = document.querySelectorAll(".vl-section");

  function switchSection(sectionId) {
    const valid = document.getElementById(`sec-${sectionId}`);
    if (!valid) sectionId = "aim";
    navLinks.forEach((link) => link.classList.toggle("active", link.dataset.section === sectionId));
    sections.forEach((sec) => sec.classList.toggle("active", sec.id === `sec-${sectionId}`));
  }

  document.querySelectorAll("[data-section]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const sec = el.dataset.section;
      window.location.hash = sec;
      switchSection(sec);
    });
  });

  window.addEventListener("hashchange", () => {
    switchSection(window.location.hash.replace("#", "") || "aim");
  });

  const toggleBtn = document.getElementById("sidebar-toggle");
  const layoutEl = document.getElementById("vl-layout");
  toggleBtn.addEventListener("click", () => layoutEl.classList.toggle("sidebar-collapsed"));

  function normalizeQuestion(q) {
    if (Array.isArray(q.options)) {
      const letters = ["A", "B", "C", "D", "E", "F"];
      return {
        question: q.question,
        items: q.options.map((text, idx) => ({ key: String(idx), label: letters[idx] || String(idx + 1), text })),
        correctKey: String(q.correctAnswer),
        getExplanation: (_chosen, isCorrect) =>
          q.explanation || (isCorrect ? "Correct!" : `Correct option: ${letters[q.correctAnswer] || q.correctAnswer}`)
      };
    }
    const entries = Object.entries(q.answers || {});
    return {
      question: q.question,
      items: entries.map(([key, text]) => ({ key, label: key.toUpperCase(), text })),
      correctKey: String(q.correctAnswer),
      getExplanation: (chosen, isCorrect) =>
        (q.explanations && q.explanations[chosen]) ||
        q.explanation ||
        (isCorrect ? "Correct!" : `Correct answer: ${String(q.correctAnswer).toUpperCase()}`)
    };
  }

  async function initQuiz(kind, containerId) {
    const container = document.getElementById(containerId);
    let data = FALLBACK_QUIZZES[kind];
    try {
      const resp = await fetch(`./experiment/${kind}.json`);
      if (resp.ok) data = await resp.json();
    } catch (_err) {
      // Fallback for file://
    }

    const questions = (data.questions || []).map(normalizeQuestion);
    container.innerHTML =
      questions
        .map((q, idx) => {
          const optsHtml = q.items
            .map(
              (item) => `
              <label class="quiz-opt">
                <input type="radio" name="${kind}-q-${idx}" value="${item.key}" />
                <span><b>${item.label}.</b> ${item.text}</span>
              </label>`
            )
            .join("");
          return `
            <div class="quiz-q">
              <div class="quiz-q-title">Q${idx + 1}. ${q.question}</div>
              ${optsHtml}
              <div class="quiz-exp" id="${kind}-exp-${idx}"></div>
            </div>`;
        })
        .join("") +
      `<div class="quiz-actions">
        <button type="button" class="vl-btn-primary" id="${kind}-submit">Submit Quiz</button>
        <span class="quiz-score" id="${kind}-score"></span>
      </div>`;

    document.getElementById(`${kind}-submit`).addEventListener("click", () => {
      let score = 0;
      questions.forEach((q, idx) => {
        const checked = container.querySelector(`input[name="${kind}-q-${idx}"]:checked`);
        const expEl = document.getElementById(`${kind}-exp-${idx}`);
        if (!checked) {
          expEl.className = "quiz-exp bad";
          expEl.textContent = "Please select an option.";
          return;
        }
        const chosen = checked.value;
        const isCorrect = chosen === q.correctKey;
        if (isCorrect) score++;
        expEl.className = `quiz-exp ${isCorrect ? "ok" : "bad"}`;
        expEl.innerHTML = q.getExplanation(chosen, isCorrect);
      });
      document.getElementById(`${kind}-score`).textContent = `Score: ${score} / ${questions.length}`;
    });
  }

  initQuiz("pretest", "pretest-container");
  initQuiz("posttest", "posttest-container");

  document.getElementById("feedback-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fb-name").value.trim() || "Student";
    document.getElementById("fb-status").textContent = `Thank you, ${name}! Your feedback has been recorded for this session.`;
    e.target.reset();
  });

  switchSection(window.location.hash.replace("#", "") || "aim");
})();
