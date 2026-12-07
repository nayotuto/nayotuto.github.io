(() => {
  const DEFAULT_LANGUAGE = "en";
  const DEFAULT_GAME = "cat-puzzle-pang";
  const validLanguages = new Set(["en", "ko"]);
  const validGames = new Set(["cat-puzzle-pang", "dokkaebi-hwatu", "popupa"]);
  const languageButtons = document.querySelectorAll("[data-language-button]");
  const gameButtons = document.querySelectorAll("[data-game-button]");
  const gameDetails = document.querySelectorAll("[data-game-detail]");
  const description = document.querySelector('meta[name="description"]');

  const pageMetadata = {
    en: {
      title: "Nayo Studio | Games",
      description: "Discover Nayo Studio games: Cat Puzzle Pang, Dokkaebi Hwatu and PoPuPa.",
    },
    ko: {
      title: "Nayo Studio | 게임",
      description: "Nayo Studio의 게임, 캣퍼즐팡, 도깨비 화투, 포퍼파를 만나보세요.",
    },
  };

  function readSavedLanguage() {
    try {
      const savedLanguage = window.localStorage.getItem("nayo-language");
      return validLanguages.has(savedLanguage) ? savedLanguage : DEFAULT_LANGUAGE;
    } catch {
      return DEFAULT_LANGUAGE;
    }
  }

  function setLanguage(language) {
    const nextLanguage = validLanguages.has(language) ? language : DEFAULT_LANGUAGE;
    document.body.dataset.language = nextLanguage;
    document.documentElement.lang = nextLanguage;
    document.title = pageMetadata[nextLanguage].title;
    description?.setAttribute("content", pageMetadata[nextLanguage].description);

    languageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.languageButton === nextLanguage));
    });

    try {
      window.localStorage.setItem("nayo-language", nextLanguage);
    } catch {
      // The language switch still works when browser storage is unavailable.
    }
  }

  function currentGameFromHash() {
    const game = window.location.hash.replace("#", "");
    return validGames.has(game) ? game : DEFAULT_GAME;
  }

  function setGame(game, options = {}) {
    const nextGame = validGames.has(game) ? game : DEFAULT_GAME;

    gameButtons.forEach((button) => {
      const isSelected = button.dataset.gameButton === nextGame;
      button.classList.toggle("is-selected", isSelected);
      button.setAttribute("aria-pressed", String(isSelected));
    });

    gameDetails.forEach((detail) => {
      detail.hidden = detail.dataset.gameDetail !== nextGame;
    });

    if (options.updateHistory) {
      window.history.pushState({ game: nextGame }, "", `#${nextGame}`);
    }

    if (options.scroll) {
      document.getElementById(nextGame)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.languageButton));
  });

  gameButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setGame(button.dataset.gameButton, { updateHistory: true, scroll: true });
    });
  });

  window.addEventListener("popstate", () => setGame(currentGameFromHash()));
  window.addEventListener("hashchange", () => setGame(currentGameFromHash()));

  setLanguage(readSavedLanguage());
  setGame(currentGameFromHash());
})();
