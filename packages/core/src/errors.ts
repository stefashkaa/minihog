import type { Cleanup, MiniHog, Properties } from './types.js';

export function captureException(client: MiniHog, exception: unknown, properties?: Properties, handled = true): void {
  const error = exception instanceof Error ? exception : new Error(String(exception));
  client.capture('$exception', {
    $exception_list: [
      {
        type: error.name,
        value: error.message,
        mechanism: { type: 'generic', handled },
        stacktrace: {
          type: 'raw',
          frames: (error.stack?.split('\n').slice(1) ?? [])
            .flatMap((line) => {
              line = line.trim().replace(/^at\s+/, '');
              const suffix = line.split(/[\r\u2028\u2029]/).at(-1)!;
              const location = /\((?:https?|file):/.exec(suffix);
              const start = location ? line.length - suffix.length + location.index + 1 : 0;
              const match = /^((?:https?|file):.*):(\d+):(\d+)\)?$/.exec(line.slice(start));
              const name = start ? line.slice(0, start - 1).trim() : undefined;
              return match && !/[\r\u2028\u2029]/.test(name ?? '')
                ? [
                    {
                      function: name,
                      filename: match[1],
                      lineno: Number(match[2]),
                      colno: Number(match[3]),
                      in_app: true
                    }
                  ]
                : [];
            })
            .reverse()
        }
      }
    ],
    ...properties
  });
}

export function startErrorCapture(client: MiniHog): Cleanup {
  if (typeof window === 'undefined') return () => {};
  const error = (event: ErrorEvent) => {
    if (event.error) captureException(client, event.error, undefined, false);
  };
  const rejection = (event: PromiseRejectionEvent) => captureException(client, event.reason, undefined, false);
  window.addEventListener('error', error);
  window.addEventListener('unhandledrejection', rejection);
  const stop = () => {
    window.removeEventListener('error', error);
    window.removeEventListener('unhandledrejection', rejection);
    unregister();
  };
  const unregister = client.addCleanup(stop);
  return stop;
}
