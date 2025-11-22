console.log("this was ran from background");

async function getActiveTab() {
    const tabs = await chrome.tabs.query({});
    
    for (let i = 0; i < tabs.length; i++) {
        if (tabs[i].active && tabs[i].url.includes("kick")) {
            return { index: tabs[i].index, id: tabs[i].id };
        }
    }
}

async function getNextKickTabId(activeTabIndex) {
    const tabs = await chrome.tabs.query({});

    for (let i = 0; i < tabs.length; i++) {
        if (tabs[i].index === activeTabIndex) {

            // Check if the next tab is a 'kick' tab and return its ID immediately
            if (i < tabs.length - 1 && tabs[i + 1]?.url?.includes("kick")) {
                return tabs[i + 1].id;
            }

            // If its the last kick tab
            if (i === tabs.length - 1) {
                return tabs[i]?.id;
            }

            // If the next one isn't 'kick', search the rest of the tabs
            if (i === activeTabIndex && !tabs[i + 1].url.includes("kick")) {
                const slicedTabs = tabs?.slice(activeTabIndex + 1);
                const nextKickTab = slicedTabs?.find(tab => tab.url.includes("kick"));
                return nextKickTab?.id;
            }
        }
    }
}


// Main message listener 
chrome.runtime.onMessage.addListener(async (msg, sender, sendResponse) => {
  
  if(msg.signal==="change tab"){
      let activeTabInfo =await getActiveTab();
      // chrome.tabs.remove(activeTabInfo.id)
      let nextKickTabId = await getNextKickTabId(activeTabInfo.index);
      console.log(nextKickTabId)
      chrome.tabs.update(nextKickTabId, { active: true })
    // console.log("Received message:", a);
  }

//   sendResponse({ reply: " was received" });

  return true; // keeps the message channel open (recommended)
});