function findMenuItem(text) {
  return [
    ...document.querySelectorAll(
      'div[role="menuitem"], button[role="menuitem"]'
    ),
  ].find((el) => el.innerText.trim() === text);
}

async function autoClean() {
  while (true) {
    const unretweetBtn = document.querySelector(
      'button[data-testid="unretweet"]'
    );
    if (unretweetBtn) {
      unretweetBtn.click();
      console.log("Clicked Undo Repost (step 1)");

      await new Promise((r) => setTimeout(r, 400));

      const confirmUndo = document.querySelector(
        'div[data-testid="unretweetConfirm"]'
      );
      if (confirmUndo) {
        confirmUndo.click();
        console.log("Confirmed Undo Repost!");
      }

      await new Promise((r) => setTimeout(r, 1200));
      continue;
    }

    const caret = document.querySelector(
      'button[aria-label="More"], div[aria-label="More"], div[data-testid="caret"], button[data-testid="caret"]'
    );
    if (!caret) {
      console.log("No tweet found — scroll down…");
      await new Promise((r) => setTimeout(r, 1200));
      continue;
    }

    caret.click();
    console.log("Opened menu…");
    await new Promise((r) => setTimeout(r, 350));

    const deleteBtn = findMenuItem("Delete");
    if (deleteBtn) {
      deleteBtn.click();
      console.log("Clicked Delete");

      await new Promise((r) => setTimeout(r, 350));
      const confirmDelete = document.querySelector(
        'div[data-testid="confirmationSheetConfirm"], button[data-testid="confirmationSheetConfirm"]'
      );

      if (confirmDelete) {
        confirmDelete.click();
        console.log("Tweet deleted!");
      }

      await new Promise((r) => setTimeout(r, 1200));
      continue;
    }

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    console.log("Nothing found — skipping…");

    await new Promise((r) => setTimeout(r, 600));
  }
}

autoClean();
