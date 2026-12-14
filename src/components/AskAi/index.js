import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

// The `askAi` config for the search modal and the sidepanel: DocSearch 4's experimental Agent
// Studio backend, with `themeConfig.algolia.askAi` as the agent id. The agent takes search
// parameters keyed by index name and rejects any other key, so the locale filter goes in as that
// index's `filters` string. Only the locale: the theme's contextual hook also adds the docs
// version tags, but it needs the docs providers, which Root.js sits outside of.
export function useAskAi() {
  const {siteConfig, i18n} = useDocusaurusContext();
  const {algolia} = siteConfig.themeConfig;

  return {
    appId: algolia.appId,
    apiKey: algolia.apiKey,
    indexName: algolia.indexName,
    assistantId: algolia.askAi.assistantId,
    agentStudio: true,
    searchParameters: {[algolia.indexName]: {filters: `language:"${i18n.currentLocale}"`}},
  };
}
