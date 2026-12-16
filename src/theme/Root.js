import { DocSearch, useDocSearch } from '@docsearch/core';
import { Sidepanel } from '@docsearch/sidepanel';
import BrowserOnly from '@docusaurus/BrowserOnly';
import { useLocation } from '@docusaurus/router';
import { useAskAi } from '@site/src/components/AskAi';
import React, { useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import AIIcon from '@site/static/icons/ai-icon.svg';

import '@docsearch/css/dist/sidepanel.css';

// The stock SidepanelButton always draws its own sparkles icon, so this is the same toggle with
// ours. It keeps the stock classes, so the DocSearch and custom.css styles still apply.
function AskAiButton() {
  const { docsearchState, setDocsearchState } = useDocSearch();

  return createPortal(
    <button
      type="button"
      className="DocSearch-SidepanelButton floating"
      aria-label="Ask AI"
      onClick={() => setDocsearchState(docsearchState === 'sidepanel' ? 'ready' : 'sidepanel')}
    >
      <AIIcon />
    </button>,
    document.body,
  );
}

// The floating Ask AI sidepanel, on its own DocSearch provider rather than the adapter's
// `sidePanel` option: the adapter keeps its provider inside the navbar SearchBar, so nothing
// outside it can open the panel with a message, which the page actions (PageActions) need.
export default function Root({ children }) {
  const askAi = useAskAi();
  const docSearchRef = useRef(null);
  const location = useLocation();

  const hideAskAIPaths = ['/playground', '/docspace-playground'];
  const showAskAI = !hideAskAIPaths.includes(location.pathname.replace(/\/$/, ''));

  useEffect(() => {
    const openDocSearchSidepanel = (event) => {
      if (docSearchRef.current && event.detail) {
        docSearchRef.current.openSidepanel(event.detail);
      }
    };

    window.addEventListener('openDocSearchSidepanel', openDocSearchSidepanel);

    return () => {
      window.removeEventListener('openDocSearchSidepanel', openDocSearchSidepanel);
    };
  }, []);

  return (
    <>
      {children}

      {showAskAI && (
        <BrowserOnly>
          {() => (
            <DocSearch ref={docSearchRef}>
              <AskAiButton />
              <Sidepanel {...askAi} suggestedQuestions={true} />
            </DocSearch>
          )}
        </BrowserOnly>
      )}
    </>
  );
}
