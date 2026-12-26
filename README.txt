ALOK CONVERSATION COPIER 1.0
Chrome / Brave on Windows 11 (Manifest V3)

INSTALL
1. Extract the ZIP to a permanent folder, e.g. Documents\Alok Conversation Copier.
2. In Brave open brave://extensions or in Chrome open chrome://extensions.
3. Turn Developer mode ON. Click Load unpacked and select the extracted folder containing manifest.json.
4. Pin Alok Conversation Copier from the browser's extensions menu.

USE
1. Open one email thread in Gmail, one chat in WhatsApp Web, or one conversation in Chatwoot.
2. Click the extension icon. A small panel opens inside the page.
3. Click Load older history for the fullest available history, or Quick extract for messages already loaded.
4. Check the message count and preview. Choose Conversation only or a ChatGPT prompt. You can edit the preview.
5. Click Copy for ChatGPT, then Open ChatGPT. Paste with Ctrl+V; review before sending.
6. TXT saves the edited preview. JSON exports structured extracted data (not manual preview edits).

TIPS
Gmail: If older messages remain collapsed, use Gmail's Expand all manually, then run Quick extract. Sender email addresses usually appear in the message header. Expand recipient details manually if needed; some recipient metadata is not exposed to the extractor. Quoted reply duplicates are generally removed. Attachments are listed where detected, not downloaded.
WhatsApp: The browser only exposes available synced history. Older history loads as the conversation scrolls upward, with a safety limit of 60 steps. If a number is hidden (e.g. linked IDs), the extension will not guess it. Open the chat with a phone number visible if available. For group chats the group name is not a phone number.
Chatwoot: Open the individual conversation, not the inbox list. Includes its Email, WhatsApp, Messenger and other message channels when the selected conversation is accessible. The extension attempts to read only the currently selected conversation in the loaded Vue store (no API calls or tokens); if unavailable it uses the visible message DOM. Contact/agent metadata may be incomplete in fallback mode. Internal notes and system activity are excluded by default where identifiable. Review the preview, especially on different Chatwoot versions. Conversation opening/scrolling can mark it as read as normal site behavior.

PRIVACY AND LIMITS
The extension uses activeTab, scripting and clipboardWrite only. It has no backend, tracking, network calls, or persistent conversation database. It works in your existing signed-in session; it does not bypass access restrictions. Extracts one conversation at a time. Opening ChatGPT does not send or paste anything automatically. Use only for conversations you are authorised to process; remove personal or confidential information if not required. Completeness depends on application rendering, synchronisation and available history. No voice transcription, binary attachments, deleted messages or hidden server-side records. A stop button permits partial results. Live production accounts were not available for testing.

TROUBLESHOOT
If no messages are detected, open the conversation, refresh, manually expand/load messages, then retry. If the toolbar icon appears inactive on a restricted browser page, open a supported website. To update, replace the extracted files, click Reload in the extensions page and refresh the target page. Click the extension icon again to close the panel. For site-specific errors provide a screenshot with private data redacted.
