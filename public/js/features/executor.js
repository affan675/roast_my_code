/**
 * Live execution in a sandboxed iframe.
 * Returns a Promise that resolves with an error string or null.
 */
const Executor = (() => {
  function runCode(code) {
    return new Promise((resolve) => {
      // Create a sandboxed iframe
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.sandbox = 'allow-scripts'; // no same-origin, no top navigation
      document.body.appendChild(iframe);

      const cleanUp = () => {
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe);
        }
      };

      // Timeout to avoid infinite loops
      const timeout = setTimeout(() => {
        cleanUp();
        resolve("Execution timed out (probably an infinite loop or too slow).");
      }, 5000);

      // Listen for errors from iframe
      const handleMessage = (event) => {
        clearTimeout(timeout);
        cleanUp();
        window.removeEventListener('message', handleMessage);
        if (event.data && event.data.type === 'runtimeError') {
          resolve(event.data.error);
        } else {
          resolve(null); // No error
        }
      };

      window.addEventListener('message', handleMessage, { once: false });

      // Build HTML for iframe
      const html = `
        <!DOCTYPE html>
        <html>
        <head><script>
          window.onerror = function(msg, url, line, col, error) {
            const errMsg = error ? error.toString() : msg;
            window.parent.postMessage({ type: 'runtimeError', error: errMsg }, '*');
            return true;
          };
        <\/script></head>
        <body><script>
          try {
            ${code}
            // If we reach here, execution succeeded
            window.parent.postMessage({ type: 'runtimeError', error: null }, '*');
          } catch(e) {
            window.parent.postMessage({ type: 'runtimeError', error: e.toString() }, '*');
          }
        <\/script></body>
        </html>
      `;

      iframe.srcdoc = html;
    });
  }

  return { runCode };
})();