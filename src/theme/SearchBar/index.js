import {useAskAi} from '@site/src/components/AskAi';
import {Context} from '@docusaurus/core/lib/client/docusaurusContext';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import SearchBar from '@theme-original/SearchBar';
import React, {useMemo} from 'react';

// The theme's SearchBar with Ask AI on Agent Studio (see useAskAi). The theme merges the
// contextual `facetFilters` into `askAi.searchParameters` whenever `themeConfig.algolia`'s
// `contextualSearch` is on, which the agent rejects. Turn it off for the search bar only (the
// search page keeps it) and pass it back as a prop, which still filters the modal's results.
export default function SearchBarWrapper(props) {
  const context = useDocusaurusContext();
  const askAi = useAskAi();
  const value = useMemo(() => {
    const {themeConfig} = context.siteConfig;
    return {
      ...context,
      siteConfig: {
        ...context.siteConfig,
        themeConfig: {...themeConfig, algolia: {...themeConfig.algolia, contextualSearch: false}},
      },
    };
  }, [context]);

  return (
    <Context.Provider value={value}>
      <SearchBar contextualSearch askAi={askAi} {...props} />
    </Context.Provider>
  );
}
