// ===== SIMPLE TABBED CONTENT MANAGER =====

// Store all tabs here. Each tab has: id, name, content
let tabs = [];

// Remember which tab is currently open
let currentTabId = null;

// Get the HTML elements we need
const tabBar = document.getElementById("tabBar");
const contentArea = document.getElementById("contentArea");
const addTabBtn = document.getElementById("addTabBtn");
const tabCount = document.getElementById("tabCount");

// STEP 1: Add a new tab
function addTab() {
  // Create a new tab object
  const newTab = {
    id: Date.now(), // Use current time as unique ID
    name: `Tab ${tabs.length + 1}`, // Name like "Tab 1", "Tab 2"
    content: `<p>Content for Tab ${tabs.length + 1}</p>`, // Default content
  };

  // Add it to the tabs array
  tabs.push(newTab);

  // Save to localStorage so it stays after refresh
  saveTabs();

  // Show the new tab
  switchTab(newTab.id);
}

// STEP 2: Switch to a different tab
function switchTab(tabId) {
  // Remember this tab as the current one
  currentTabId = tabId;

  // Find the tab data in our array
  const tab = tabs.find((t) => t.id === tabId);
  if (!tab) return; // Stop if tab doesn't exist

  // Update all tab buttons to show which one is active
  document.querySelectorAll(".tab-btn").forEach((button) => {
    if (button.dataset.tabId == tabId) {
      button.classList.add("active"); // Highlight this tab
    } else {
      button.classList.remove("active"); // Remove highlight from others
    }
  });

  // Show the content of this tab
  contentArea.innerHTML = tab.content;
  contentArea.classList.remove("empty");

  // Save which tab is active
  saveTabs();
}

// STEP 3: Rename a tab
function renameTab(tabId) {
  // Find the tab to rename
  const tab = tabs.find((t) => t.id === Number(tabId));
  if (!tab) return; // Stop if tab doesn't exist

  // Ask user for new name
  const newName = prompt("Enter new tab name:", tab.name);

  // If user entered something, update it
  if (newName && newName.trim() !== "") {
    tab.name = newName.trim();
    saveTabs(); // Save changes
    renderTabs(); // Update the display
  }
}

// STEP 4: Delete a tab
function deleteTab(tabId) {
  // Remove the tab from the array
  tabs = tabs.filter((tab) => tab.id !== Number(tabId));

  // If we deleted the current tab, switch to another one
  if (currentTabId === Number(tabId)) {
    if (tabs.length > 0) {
      switchTab(tabs[0].id); // Go to first tab
    } else {
      // No tabs left - show message
      contentArea.innerHTML =
        "No tabs available. Click 'Add Tab' to create one.";
      contentArea.classList.add("empty");
      currentTabId = null;
    }
  }

  saveTabs(); // Save changes
  renderTabs(); // Update the display
}

// STEP 5: Draw all tabs on the screen
function renderTabs() {
  // Clear the tab bar
  tabBar.innerHTML = "";

  // Create a button for each tab
  tabs.forEach((tab) => {
    // Create the tab button
    const tabButton = document.createElement("div");
    tabButton.className = "tab-btn";
    tabButton.dataset.tabId = tab.id;

    // Highlight if this is the current tab
    if (tab.id === currentTabId) {
      tabButton.classList.add("active");
    }

    // Add the tab name
    const tabNameSpan = document.createElement("span");
    tabNameSpan.className = "tab-name";
    tabNameSpan.textContent = tab.name;

    // Create rename button
    const renameButton = document.createElement("button");
    renameButton.className = "rename-btn";
    renameButton.textContent = "✎";
    renameButton.title = "Rename";

    // Create delete button
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "✕";
    deleteButton.title = "Delete";

    // Put everything together
    tabButton.appendChild(tabNameSpan);
    tabButton.appendChild(renameButton);
    tabButton.appendChild(deleteButton);

    // Add to the tab bar
    tabBar.appendChild(tabButton);
  });

  // Update the counter
  updateTabCount();
}

// STEP 6: Save tabs to localStorage
function saveTabs() {
  // Convert tabs array to text and save it
  localStorage.setItem("tabsData", JSON.stringify(tabs));

  // Also save which tab is currently active
  localStorage.setItem("currentTabId", currentTabId);
}

// STEP 7: Load tabs from localStorage
function loadTabs() {
  // Try to get tabs from localStorage
  const savedData = localStorage.getItem("tabsData");
  const savedTabId = localStorage.getItem("currentTabId");

  if (savedData) {
    // We found saved tabs, use them
    tabs = JSON.parse(savedData);
  } else {
    // No saved tabs, create a default one
    tabs = [
      {
        id: Date.now(),
        name: "Home",
        content: "<p>Welcome to the dashboard!</p>",
      },
    ];
  }

  // Set which tab should be active
  if (savedTabId && tabs.find((t) => t.id === Number(savedTabId))) {
    currentTabId = Number(savedTabId);
  } else {
    currentTabId = tabs.length > 0 ? tabs[0].id : null;
  }

  // Draw everything
  renderTabs();

  // Show the current tab's content
  if (currentTabId) {
    switchTab(currentTabId);
  }
}

// STEP 8: Update the tab counter
function updateTabCount() {
  const count = tabs.length;
  const word = count === 1 ? "tab" : "tabs";
  tabCount.textContent = `${count} ${word}`;
}

// STEP 9: Handle clicks on tabs, rename buttons, and delete buttons
tabBar.addEventListener("click", (event) => {
  // Check what was clicked
  const renameBtn = event.target.closest(".rename-btn");
  const deleteBtn = event.target.closest(".delete-btn");
  const tabBtn = event.target.closest(".tab-btn");

  if (renameBtn) {
    // Rename button was clicked
    renameTab(tabBtn.dataset.tabId);
  } else if (deleteBtn) {
    // Delete button was clicked
    deleteTab(tabBtn.dataset.tabId);
  } else if (tabBtn) {
    // Tab itself was clicked - switch to it
    switchTab(Number(tabBtn.dataset.tabId));
  }
});

// STEP 10: Add button click handler
addTabBtn.addEventListener("click", addTab);

// STEP 11: Load saved tabs when page opens
loadTabs();
