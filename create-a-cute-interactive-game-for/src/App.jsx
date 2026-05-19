const fruits = [
  {
    id: "apple",
    emoji: "🍎",
    arabic: "تفاح",
    spoken: "تُفّاح",
    color: "bg-petal",
    ring: "ring-rose-200"
  },
  {
    id: "banana",
    emoji: "🍌",
    arabic: "موز",
    spoken: "موز",
    color: "bg-lemon",
    ring: "ring-yellow-200"
  },
  {
    id: "strawberry",
    emoji: "🍓",
    arabic: "فراولة",
    spoken: "فراوْلة",
    color: "bg-rose-100",
    ring: "ring-pink-200"
  },
  {
    id: "grapes",
    emoji: "🍇",
    arabic: "عنب",
    spoken: "عِنَب",
    color: "bg-violet-100",
    ring: "ring-violet-200"
  },
  {
    id: "orange",
    emoji: "🍊",
    arabic: "برتقان",
    spoken: "بُرتقان",
    color: "bg-orange-100",
    ring: "ring-orange-200"
  },
  {
    id: "watermelon",
    emoji: "🍉",
    arabic: "بطيخ",
    spoken: "بَطيخ",
    color: "bg-mint",
    ring: "ring-green-200"
  }
];

const praise = [
  "برافو يا بطل!",
  "شطورة! إجابة صح!",
  "الله! ممتاز!",
  "حلو أوي!"
];

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function makeRound(previousTargetId) {
  let target = fruits[Math.floor(Math.random() * fruits.length)];

  if (previousTargetId && fruits.length > 1) {
    while (target.id === previousTargetId) {
      target = fruits[Math.floor(Math.random() * fruits.length)];
    }
  }

  const choices = shuffle([
    target,
    ...shuffle(fruits.filter((fruit) => fruit.id !== target.id)).slice(0, 3)
  ]);

  return { target, choices };
}

function App() {
  const [round, setRound] = React.useState(() => makeRound());
  const [message, setMessage] = React.useState("اختار الفاكهة الصح");
  const [picked, setPicked] = React.useState(null);
  const [score, setScore] = React.useState(0);
  const [isCorrect, setIsCorrect] = React.useState(false);

  function chooseFruit(fruit) {
    setPicked(fruit.id);

    if (fruit.id === round.target.id) {
      setScore((value) => value + 1);
      setIsCorrect(true);
      setMessage(praise[Math.floor(Math.random() * praise.length)]);

      window.setTimeout(() => {
        setRound(makeRound(round.target.id));
        setPicked(null);
        setIsCorrect(false);
        setMessage("اختار الفاكهة الصح");
      }, 1200);

      return;
    }

    setIsCorrect(false);
    setMessage("قريب! جرّب كمان مرة");
  }

  return (
    <section className="min-h-screen px-4 py-5 sm:px-6 sm:py-8">
      <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] w-full max-w-5xl flex-col justify-between rounded-[2rem] border-4 border-white/70 bg-white/55 p-4 shadow-soft backdrop-blur sm:p-6">
        <header className="flex items-center justify-between gap-3 text-left" dir="ltr">
          <div className="rounded-full bg-white/80 px-4 py-2 text-lg font-bold text-clay shadow-sm sm:text-xl">
            ⭐ {score}
          </div>
          <div className="rounded-full bg-mint px-4 py-2 text-sm font-bold text-cocoa shadow-sm sm:text-base">
            مصري لطيف
          </div>
        </header>

        <div className="mx-auto w-full max-w-3xl py-5 text-center">
          <p className="mb-3 text-xl font-bold text-clay sm:text-2xl">دَوّر على</p>
          <div className="mx-auto mb-4 inline-flex min-w-56 items-center justify-center gap-3 rounded-[1.5rem] border-4 border-white bg-skysoft px-8 py-5 shadow-soft">
            <span className="text-5xl" aria-hidden="true">
              {round.target.emoji}
            </span>
            <div>
              <h1 className="text-5xl font-black leading-tight text-cocoa sm:text-6xl">
                {round.target.arabic}
              </h1>
              <p className="mt-1 text-xl font-bold text-clay">{round.target.spoken}</p>
            </div>
          </div>
          <p
            className={`mx-auto min-h-12 max-w-md rounded-full px-5 py-3 text-xl font-black transition ${
              isCorrect
                ? "bg-mint text-green-800"
                : picked
                  ? "bg-lemon text-amber-800"
                  : "bg-white/75 text-cocoa"
            }`}
            role="status"
            aria-live="polite"
          >
            {message}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {round.choices.map((fruit) => {
            const selected = picked === fruit.id;
            const correctSelected = selected && fruit.id === round.target.id;
            const wrongSelected = selected && fruit.id !== round.target.id;

            return (
              <button
                key={fruit.id}
                type="button"
                onClick={() => chooseFruit(fruit)}
                className={`${fruit.color} ${fruit.ring} min-h-36 rounded-[1.75rem] border-4 border-white p-3 text-center shadow-soft ring-offset-4 transition hover:-translate-y-1 hover:ring-4 focus:outline-none focus:ring-4 active:scale-95 sm:min-h-44 ${
                  correctSelected ? "scale-[1.03] ring-4 ring-green-300" : ""
                } ${wrongSelected ? "ring-4 ring-amber-300" : ""}`}
                aria-label={`${fruit.arabic} ${fruit.emoji}`}
              >
                <span className="block text-6xl sm:text-7xl" aria-hidden="true">
                  {fruit.emoji}
                </span>
                <span className="mt-3 block text-3xl font-black text-cocoa sm:text-4xl">
                  {fruit.arabic}
                </span>
              </button>
            );
          })}
        </div>

        <footer className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => {
              setRound(makeRound(round.target.id));
              setPicked(null);
              setIsCorrect(false);
              setMessage("اختار الفاكهة الصح");
            }}
            className="rounded-full bg-white/85 px-6 py-3 text-lg font-black text-clay shadow-sm transition hover:bg-white focus:outline-none focus:ring-4 focus:ring-skysoft"
          >
            فاكهة جديدة ✨
          </button>
        </footer>
      </div>
    </section>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
