import React, { useEffect } from "react";
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useColorMode} from '@docusaurus/theme-common';
import { code } from "@site/src/components/Modal/TryNowCodeModal/CodeBlock/types";
import { signToken } from "@site/src/utils/signToken";

interface OnlyOfficeEditorProps {
  fileType: string; // e.g., "docx", "xlsx", "pptx", "pdf"
  code: string;
  height?: string;
  templateUrl?: string;
  zoom?: number;
  config?: code;
  isDemo?: boolean;
  isForm?: boolean;
  externalScript?: {
    beforeDocumentReady: string;
    onDocumentReady: string;
    otherFunctional: string;
  };
}

// Loads api.js once per page. An editor that mounts while the script is loading waits for the same script element.
export const loadDocsApi = (documentServer: string): Promise<void> => {
  if (window.DocsAPI) return Promise.resolve();

  const apiUrl = new URL("/web-apps/apps/api/documents/api.js", documentServer).toString();

  return new Promise((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${apiUrl}"]`);
    if (!script) {
      script = document.createElement("script");
      script.type = "text/javascript";
      script.src = apiUrl;
      document.body.appendChild(script);
    }
    script.addEventListener("load", () => resolve());
    script.addEventListener("error", () => reject(new Error("Failed to load OnlyOffice API script.")));
  });
};

const getDocumentType = (fileType: string): string => {
  switch (fileType) {
    case "xlsx":
    case "xls":
    case "ods":
    case "csv":
      return "cell";
    case "pptx":
    case "ppsx":
    case "ppt":
    case "odp":
      return "slide";
    case "pdf":
      return "pdf";
    case "docx":
    default:
      return "word"; // Default to "word" for unknown file types
  }
};

const getDocumentName = (fileType: string, isDemo: boolean = false, isForm: boolean = false): string => {
  if (isDemo) {
    return isForm ? "demo-invoice" : "demo";
  }
  return (fileType !== "pdf" || isForm) ? "new" : "blank";
};

const createDocumentConfig = (fileType: string, templateUrl: string, title?: string, isDemo: boolean = false, isForm: boolean = false): object => {
  return {
    fileType,
    key: `doc-${Date.now()}`,
    title: title || `Example Document.${fileType}`,
    url: templateUrl ? templateUrl : `https://static.onlyoffice.com/assets/docs/samples/${getDocumentName(fileType, isDemo, isForm)}.${fileType}`
  };
};

function deepMerge<T extends object>(target: T, ...sources: Partial<T>[]): T {
  const result = { ...target } as T;

  for (const source of sources) {
    for (const key in source) {
      const targetVal = result[key];
      const sourceVal = source[key];

      if (sourceVal && typeof sourceVal === "object" && !Array.isArray(sourceVal)) {
        result[key] = deepMerge(
          (targetVal && typeof targetVal === "object" ? targetVal : {}) as any,
          sourceVal as any
        );
      } else {
        result[key] = sourceVal as any;
      }
    }
  }

  return result;
}

const scriptId: string = "editorScript";

const addScript = async (tokenServer: string, fileType: string, code: string, theme: string, templateUrl: string, zoom: number,
                         externalConfig?: code, externalScript?: OnlyOfficeEditorProps["externalScript"], isDemo: boolean = false, isForm: boolean = false): Promise<void> => {
  const scriptConfig = document.createElement("script");
  scriptConfig.id = scriptId;
  scriptConfig.type = "text/javascript";

  const documentConfig = createDocumentConfig(fileType, templateUrl, externalConfig?.document?.title, isDemo, isForm);

  if (externalConfig?.editorConfig?.customization?.logo?.image) {
    externalConfig.editorConfig.customization.logo.image = new URL("/assets/images/try-docs/example-logo.png", window.location.origin).href;
  }

  if (externalConfig?.editorConfig?.customization?.customer?.logo) {
    externalConfig.editorConfig.customization.customer.logo = new URL("/assets/images/try-docs/example-logo-big.png", window.location.origin).href;
  }

  const config = deepMerge<code>(
    externalConfig || {},
    {
      document: documentConfig,
      documentType: getDocumentType(fileType),
      editorConfig: {
        callbackUrl: "",
        customization: {
          anonymous: { request: false },
          uiTheme: theme === "dark" ? "default-dark" : "default-light",
          features: { featuresTips: false },
          zoom: zoom,
        },
      },
    },
  );

  const token = await signToken(config, { tokenServer });

  scriptConfig.innerHTML = `
    if (window.connector) {
      try {
        window.connector.disconnect?.();
      } catch (error) {
        console.warn("Failed to disconnect connector:", error);
      }
      window.connector = null;
    }

    if (window.docEditor) {
      window.docEditor.destroyEditor();
      window.docEditor = null;
    }

    (() => {
      ${externalScript?.beforeDocumentReady}
      window.onDocumentReady = function() {
        window.connector = docEditor.createConnector();
        connector.callCommand(() => {
          ${code}
        }, () => {
        });
        ${externalScript?.onDocumentReady}
      };

      const config = ${JSON.stringify(config)};
      config.token = "${token}";
      config.events = {
        onDocumentReady: window.onDocumentReady,
      };

      window.docEditor = new DocsAPI.DocEditor("placeholder", config);
      ${externalScript?.otherFunctional}
    })();
  `;

  document.body.appendChild(scriptConfig);
};

const OnlyOfficeEditor: React.FC<OnlyOfficeEditorProps> = ({
  fileType,
  code,
  height = "700px",
  templateUrl,
  zoom,
  config,
  isDemo = false,
  isForm = false,
  externalScript = { 
    beforeDocumentReady:"",
    onDocumentReady:"",
    otherFunctional:"" 
  }
}) => {
  const {
    siteConfig: {customFields},
  } = useDocusaurusContext();

  const {colorMode} = useColorMode();
  const documentServer = customFields.documentServer as string;
  const tokenServer = customFields.tokenServer as string;

  useEffect(() => {
    let cancelled = false;

    loadDocsApi(documentServer)
      .then(() => {
        if (!cancelled) {
          return addScript(tokenServer, fileType, code, colorMode, templateUrl, zoom, config, externalScript, isDemo, isForm);
        }
      })
      .catch((e) => console.error(e));

    return () => {
      cancelled = true;
      document.getElementById(scriptId)?.remove();
    };
  }, []);

  return (
    <div style={{ height }}>
      <div id="placeholder"></div>
    </div>
  );
};

export default OnlyOfficeEditor;