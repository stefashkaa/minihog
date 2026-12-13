import { useState } from '#imports';

export function useDocsChat() {
  return useState('docs-chat-open', () => false);
}
