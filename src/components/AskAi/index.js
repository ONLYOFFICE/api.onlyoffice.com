import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

// The Ask AI config shared by the search modal (src/theme/SearchBar) and the floating sidepanel
// (src/theme/Root.js): the Agent Studio agent from `themeConfig.docsearch.askAi`, with the locale
// filter as that index's `filters` string. Only the locale: the adapter's own contextual filters
// would also restrict the agent to the current docs version tags, which hides the other sections
// from a page outside the docs (the changelog), and Root.js sits outside the docs providers anyway.
export function useAskAi() {
  const {siteConfig, i18n} = useDocusaurusContext();
  const {docsearch} = siteConfig.themeConfig;
  const indexName = docsearch.indices[0].name;

  return {
    appId: docsearch.appId,
    apiKey: docsearch.apiKey,
    agentId: docsearch.askAi.agentId,
    searchParameters: {[indexName]: {filters: `language:"${i18n.currentLocale}"`}},
  };
}
