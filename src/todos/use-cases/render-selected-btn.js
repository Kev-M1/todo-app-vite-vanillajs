export const renderSelectedBtn = (selectedBtn, selectionBtnsId) => {
  selectedBtn.classList.add('selected');
  const selectionsBtnsElements = document.querySelectorAll(selectionBtnsId);

  selectionsBtnsElements.forEach(btn => {
    if (btn !== selectedBtn) {
      btn.classList.remove('selected');
    }
  });
};