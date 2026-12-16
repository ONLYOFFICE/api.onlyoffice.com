import {useAskAi} from '@site/src/components/AskAi';
import SearchBar from '@theme-original/SearchBar';
import React from 'react';

// The adapter's SearchBar with our Ask AI config (see useAskAi). A prop replaces the whole
// `themeConfig.docsearch.askAi`, so the modal's Ask AI gets the locale filter only, while the
// keyword search keeps the adapter's contextual search.
export default function SearchBarWrapper(props) {
  const askAi = useAskAi();

  return <SearchBar askAi={askAi} {...props} />;
}
