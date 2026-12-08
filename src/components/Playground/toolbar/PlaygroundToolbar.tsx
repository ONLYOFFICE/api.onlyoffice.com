'use client';

import * as AlertDialog from "@radix-ui/react-alert-dialog";
import * as Select from "@radix-ui/react-select";

import * as React from 'react';
import { useCallback, useRef, useState } from "react";
import { EditorType, ModeType, ScriptType, FileType, usePlaygroundRootContext } from '../root/PlaygroundRootContext';
import styles from './PlaygroundToolbar.module.css';

const STORAGE_KEY = 'playground_server_config';

const normalizeServerUrl = (url: string): string =>
    url.endsWith('/') ? url : `${url}/`;

export const PlaygroundToolbar = () => {
    const { editorType, modeType, scriptType, fileType, isScriptModified, theme, setTheme, dispatch, documentServerUrl, documentServerSecret, defaultDocumentServerUrl } = usePlaygroundRootContext();

    const [dialogOpen, setDialogOpen] = useState(false);
    const [pendingEditorType, setPendingEditorType] = useState<EditorType | null>(null);
    const [pendingScriptType, setPendingScriptType] = useState<ScriptType | null>(null);

    const [settingsOpen, setSettingsOpen] = useState(false);
    const [serverUrl, setServerUrl] = useState(documentServerUrl);
    const [serverSecret, setServerSecret] = useState(documentServerSecret);
    const secretInputRef = useRef<HTMLInputElement>(null);

    const isCustomServer = documentServerUrl !== defaultDocumentServerUrl || !!documentServerSecret;

    const handleOpenSettings = useCallback(() => {
        setServerUrl(documentServerUrl);
        setServerSecret(documentServerSecret);
        setSettingsOpen(true);
    }, [documentServerUrl, documentServerSecret]);

    const handleSaveSettings = useCallback(() => {
        const trimmedUrl = serverUrl.trim();
        const url = trimmedUrl ? normalizeServerUrl(trimmedUrl) : defaultDocumentServerUrl;
        const secret = serverSecret.trim();
        dispatch({ type: 'SET_SERVER_CONFIG', payload: { documentServerUrl: url, documentServerSecret: secret } });
        try {
            if (url !== defaultDocumentServerUrl || secret) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify({ url, secret }));
            } else {
                localStorage.removeItem(STORAGE_KEY);
            }
        } catch {}
        setSettingsOpen(false);
    }, [serverUrl, serverSecret, defaultDocumentServerUrl, dispatch]);

    const handleResetSettings = useCallback(() => {
        setServerUrl(defaultDocumentServerUrl);
        setServerSecret('');
    }, [defaultDocumentServerUrl]);

    const handleEditorTypeChange = useCallback((value: string) => {
        const newEditorType = value as EditorType;

        if (isScriptModified && scriptType !== 'config') {
            setPendingEditorType(newEditorType);
            setDialogOpen(true);
        } else {
            dispatch({ type: 'SET_EDITOR_TYPE', payload: newEditorType, replace: true });
        }
    }, [isScriptModified, scriptType, dispatch]);

    const handleConfirmChange = useCallback(() => {
        if (pendingEditorType) {
            dispatch({ type: 'SET_EDITOR_TYPE', payload: pendingEditorType, replace: true });
            setPendingEditorType(null);
        } else if (pendingScriptType) {
            dispatch({ type: 'SET_SCRIPT_TYPE', payload: pendingScriptType, replace: true });
            setPendingScriptType(null);
        }
        setDialogOpen(false);
    }, [pendingEditorType, pendingScriptType, dispatch]);

    const handleKeepScript = useCallback(() => {
        if (pendingEditorType) {
            dispatch({ type: 'SET_EDITOR_TYPE', payload: pendingEditorType });
            setPendingEditorType(null);
        } else if (pendingScriptType) {
            dispatch({ type: 'SET_SCRIPT_TYPE', payload: pendingScriptType });
            setPendingScriptType(null);
        }
        setDialogOpen(false);
    }, [pendingEditorType, pendingScriptType, dispatch]);

    const handleCancelChange = () => {
        setPendingEditorType(null);
        setPendingScriptType(null);
        setDialogOpen(false);
    };

    const handleScriptTypeChange = useCallback((value: string) => {
        const newScriptType = value as ScriptType;

        if (isScriptModified && scriptType !== 'config' && newScriptType !== 'config') {
            setPendingScriptType(newScriptType);
            setDialogOpen(true);
        } else {
            dispatch({ type: 'SET_SCRIPT_TYPE', payload: newScriptType, replace: true });
        }
    }, [isScriptModified, scriptType, dispatch]);

    const handleModeTypeChange = useCallback((value: string) => {
        dispatch({ type: 'SET_MODE_TYPE', payload: value as ModeType });
    }, [dispatch]);

    const handleFileTypeChange = useCallback((value: string) => {
        dispatch({ type: 'SET_FILE_TYPE', payload: value as FileType });
    }, [dispatch]);

    const handleThemeChange = useCallback((value: string) => {
        setTheme(value as 'light' | 'dark');
    }, [setTheme]);

    return (
        <div className={styles.Toolbar}>
            <div className={styles.ToolbarGroup}>
                <div className={styles.Label}>Editor:</div>
                <Select.Root value={editorType} onValueChange={handleEditorTypeChange}>
                    <Select.Trigger className={styles.SelectTrigger}>
                        <Select.Value />
                        <Select.Icon asChild>
                            <div className={styles.SelectIcon}/>
                        </Select.Icon>
                    </Select.Trigger>
                    <Select.Portal>
                        <Select.Content className={styles.SelectContent} position='popper'>
                            <Select.Viewport className={styles.SelectPopup}>
                                <Select.Item value="word" className={styles.SelectOption}>
                                    <Select.ItemText>Document</Select.ItemText>
                                </Select.Item>
                                <Select.Item value="cell" className={styles.SelectOption}>
                                    <Select.ItemText>Spreadsheet</Select.ItemText>
                                </Select.Item>
                                <Select.Item value="slide" className={styles.SelectOption}>
                                    <Select.ItemText>Presentation</Select.ItemText>
                                </Select.Item>
                                <Select.Item value="form" className={styles.SelectOption}>
                                    <Select.ItemText>Form</Select.ItemText>
                                </Select.Item>
                                <Select.Item value="pdf" className={styles.SelectOption}>
                                    <Select.ItemText>PDF</Select.ItemText>
                                </Select.Item>
                            </Select.Viewport>
                        </Select.Content>
                    </Select.Portal>
                </Select.Root>
            </div>

            <div className={styles.ToolbarGroup}>
                <div className={styles.Label}>Script:</div>
                <Select.Root value={scriptType} onValueChange={handleScriptTypeChange}>
                    <Select.Trigger className={styles.SelectTrigger}>
                        <Select.Value />
                        <Select.Icon asChild>
                            <div className={styles.SelectIcon}/>
                        </Select.Icon>
                    </Select.Trigger>
                    <Select.Portal>
                        <Select.Content className={styles.SelectContent} position='popper'>
                            <Select.Viewport className={styles.SelectPopup}>
                                <Select.Item value="config" className={styles.SelectOption}>
                                    <Select.ItemText>Config</Select.ItemText>
                                </Select.Item>
                                <Select.Item value="connector" className={styles.SelectOption}>
                                    <Select.ItemText>Automation API</Select.ItemText>
                                </Select.Item>
                                <Select.Item value="office-js-api" className={styles.SelectOption}>
                                    <Select.ItemText>Office JS API</Select.ItemText>
                                </Select.Item>
                                <Select.Item value="plugin" className={styles.SelectOption}>
                                    <Select.ItemText>Plugin</Select.ItemText>
                                </Select.Item>
                                <Select.Item value="builder" className={styles.SelectOption}>
                                    <Select.ItemText>Builder</Select.ItemText>
                                </Select.Item>
                            </Select.Viewport>
                        </Select.Content>
                    </Select.Portal>
                </Select.Root>
            </div>

            <div className={styles.ToolbarGroup}>
                <div className={styles.Label}>Mode:</div>
                <Select.Root value={modeType} onValueChange={handleModeTypeChange}>
                    <Select.Trigger className={styles.SelectTrigger}>
                        <Select.Value />
                        <Select.Icon asChild>
                            <div className={styles.SelectIcon}/>
                        </Select.Icon>
                    </Select.Trigger>
                    <Select.Portal>
                        <Select.Content className={styles.SelectContent} position='popper'>
                            <Select.Viewport className={styles.SelectPopup}>
                                <Select.Item value="desktop" className={styles.SelectOption}>
                                    <Select.ItemText>Desktop</Select.ItemText>
                                </Select.Item>
                                <Select.Item value="mobile" className={styles.SelectOption}>
                                    <Select.ItemText>Mobile</Select.ItemText>
                                </Select.Item>
                                <Select.Item value="embedded" className={styles.SelectOption}>
                                    <Select.ItemText>Embedded</Select.ItemText>
                                </Select.Item>
                            </Select.Viewport>
                        </Select.Content>
                    </Select.Portal>
                </Select.Root>
            </div>

            <div className={styles.ToolbarGroup}>
                <div className={styles.Label}>File:</div>
                <Select.Root value={fileType} onValueChange={handleFileTypeChange}>
                    <Select.Trigger className={styles.SelectTrigger}>
                        <Select.Value />
                        <Select.Icon asChild>
                            <div className={styles.SelectIcon}/>
                        </Select.Icon>
                    </Select.Trigger>
                    <Select.Portal>
                        <Select.Content className={styles.SelectContent} position='popper'>
                            <Select.Viewport className={styles.SelectPopup}>
                                <Select.Item value="sample" className={styles.SelectOption}>
                                    <Select.ItemText>Sample</Select.ItemText>
                                </Select.Item>
                                <Select.Item value="blank" className={styles.SelectOption}>
                                    <Select.ItemText>Blank</Select.ItemText>
                                </Select.Item>
                            </Select.Viewport>
                        </Select.Content>
                    </Select.Portal>
                </Select.Root>
            </div>

            <div className={styles.ToolbarGroup}>
                <button
                    className={`${styles.SettingsButton} ${isCustomServer ? styles.SettingsButtonActive : ''}`}
                    onClick={handleOpenSettings}
                    title={isCustomServer ? "Settings (modified)" : "Settings"}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="3"/>
                        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
                    </svg>
                </button>
            </div>

            <div className={`${styles.ToolbarGroup} ${styles.ToolbarGroupRight}`}>
                <div className={styles.Label}>Theme:</div>
                <Select.Root value={theme} onValueChange={handleThemeChange}>
                    <Select.Trigger className={styles.SelectTrigger}>
                        <Select.Value />
                        <Select.Icon asChild>
                            <div className={styles.SelectIcon}/>
                        </Select.Icon>
                    </Select.Trigger>
                    <Select.Portal>
                        <Select.Content className={styles.SelectContent} position='popper'>
                            <Select.Viewport className={styles.SelectPopup}>
                                <Select.Item value="light" className={styles.SelectOption}>
                                    <Select.ItemText>Light</Select.ItemText>
                                </Select.Item>
                                <Select.Item value="dark" className={styles.SelectOption}>
                                    <Select.ItemText>Dark</Select.ItemText>
                                </Select.Item>
                            </Select.Viewport>
                        </Select.Content>
                    </Select.Portal>
                </Select.Root>
            </div>

            <AlertDialog.Root open={dialogOpen} onOpenChange={setDialogOpen}>
                <AlertDialog.Portal>
                    <AlertDialog.Overlay className={styles.DialogOverlay} />
                    <AlertDialog.Content className={styles.DialogContent}>
                        <AlertDialog.Title className={styles.DialogTitle}>
                            Script Modified
                        </AlertDialog.Title>
                        <AlertDialog.Description className={styles.DialogDescription}>
                            You have modified the script. Do you want to replace it with the default script?
                        </AlertDialog.Description>
                        <div className={styles.DialogActions}>
                            <AlertDialog.Action asChild>
                                <button onClick={handleConfirmChange} className={styles.ConfirmButton}>
                                    Replace Script
                                </button>
                            </AlertDialog.Action>
                            <AlertDialog.Action asChild>
                                <button onClick={handleKeepScript} className={styles.KeepButton}>
                                    Keep Script
                                </button>
                            </AlertDialog.Action>
                            <AlertDialog.Cancel asChild>
                                <button onClick={handleCancelChange} className={styles.CancelButton}>
                                    Cancel
                                </button>
                            </AlertDialog.Cancel>
                        </div>
                    </AlertDialog.Content>
                </AlertDialog.Portal>
            </AlertDialog.Root>

            {settingsOpen && (
                <>
                    <div className={styles.DialogOverlay} onClick={() => setSettingsOpen(false)} />
                    <div className={styles.DialogContent} style={{ maxWidth: 480 }} onKeyDown={(e) => { if (e.key === 'Escape') setSettingsOpen(false) }}>
                        <div className={styles.DialogTitle}>Document Server Settings</div>
                        <p className={styles.DialogDescription}>
                            Connect to your own ONLYOFFICE Document Server to test the API with your instance
                            and your own files. The secret stays in this browser and signs the editor config here.
                            Leave both fields empty to use the default server.
                        </p>
                        <div className={styles.SettingsForm}>
                            <label className={styles.SettingsLabel}>
                                Server URL
                                <input
                                    className={styles.SettingsInput}
                                    type="url"
                                    value={serverUrl}
                                    onChange={(e) => setServerUrl(e.target.value)}
                                    placeholder={defaultDocumentServerUrl}
                                    autoFocus
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') secretInputRef.current?.focus()
                                    }}
                                />
                            </label>
                            <label className={styles.SettingsLabel}>
                                JWT Secret
                                <input
                                    ref={secretInputRef}
                                    className={styles.SettingsInput}
                                    type="text"
                                    value={serverSecret}
                                    onChange={(e) => setServerSecret(e.target.value)}
                                    placeholder="Leave empty if JWT is disabled"
                                    autoComplete="off"
                                    spellCheck={false}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') handleSaveSettings()
                                    }}
                                />
                            </label>
                        </div>
                        <div className={styles.DialogActions}>
                            <button onClick={handleResetSettings} className={styles.CancelButton}>
                                Reset to Default
                            </button>
                            <button onClick={() => setSettingsOpen(false)} className={styles.CancelButton}>
                                Cancel
                            </button>
                            <button onClick={handleSaveSettings} className={styles.ConfirmButton}>
                                Apply
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}
