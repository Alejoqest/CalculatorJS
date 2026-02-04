export const elements = {
  display: document.querySelector("#display"),
  historyDisplay: document.querySelector("#history"),
  area: document.querySelector(".btn-area"),
  resetBtn: document.querySelector(".reset"),
  error: document.querySelector(".error"),
  history: document.querySelector(".history-section"),
  historyList: document.querySelector(".history-list"),
  historyResetBtn: document.querySelector("#btn-reset-history.history-btn"),
  historyBtn: document.querySelector("#show-history")
};

export const setEvents = (
  funNum,
  funType,
  funRes,
  funDel,
  funEra,
  funIn,
  resetHistory,
  funHistory,
) => {
  elements.area.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    btn.classList.contains("num")
      ? funNum(btn)
      : btn.classList.contains("calc")
        ? funType(btn)
        : btn.classList.contains("result")
          ? funRes(btn)
          : btn.classList.contains("reset")
            ? funDel(btn)
            : funEra(btn);
  });
  elements.display.addEventListener("change", funIn);
  elements.historyResetBtn.addEventListener("click", resetHistory);
  elements.historyList.addEventListener("click", (e) => {
    const item = e.target.closest(".history-item");
    if (!item) return;
    funHistory(item);
  });
  elements.historyBtn.addEventListener("click", () => {
    const i = elements.history.classList.toggle("hidden")
    elements.historyResetBtn.style.display = i ? 'none' : 'initial';
  })
};
