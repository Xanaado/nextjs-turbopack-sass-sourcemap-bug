export default function Home() {
  return (
    <>
      <header className="header">
        <h1 className="header__title">Next.js 16 Turbopack SASS Source Map Bug</h1>
        <p className="header__subtitle">Inspect element to see incorrect source map filenames</p>
      </header>

      <div className="container">
        <section className="demo-section">
          <h2>Source Map Issue Demonstration</h2>
          <p>
            When you inspect the elements below in DevTools, the CSS source maps
            show <strong>index.scss</strong> instead of the actual component files
            (<strong>components/button.scss</strong> or <strong>components/header.scss</strong>).
          </p>
          <p>
            <strong>Steps to reproduce:</strong>
          </p>
          <ol>
            <li>Open Chrome/Edge DevTools (F12)</li>
            <li>Right-click on the button below and select "Inspect"</li>
            <li>Look at the CSS rules in the Styles panel</li>
            <li>Notice the source location shows "index.scss:X" instead of "components/button.scss:X"</li>
            <li>Repeat with the header element above</li>
          </ol>
        </section>

        <section className="demo-section">
          <h2>Test Components</h2>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button className="button">Primary Button</button>
            <button className="button button--secondary">Secondary Button</button>
          </div>
        </section>

        <section className="demo-section">
          <h2>Expected Behavior</h2>
          <p>
            The source maps should point to:
          </p>
          <ul>
            <li><code>components/button.scss:3</code> for .button styles</li>
            <li><code>components/header.scss:2</code> for .header styles</li>
          </ul>
          <p>
            <strong>Actual Behavior:</strong> All styles incorrectly show <code>index.scss</code>
            with the line number from the original component file.
          </p>
        </section>

        <section className="demo-section">
          <h2>Technical Details</h2>
          <ul>
            <li>Next.js: 16.1.1-canary.14</li>
            <li>Turbopack: Dev mode</li>
            <li>SASS: 1.97.0</li>
            <li>Using @use directives (not @import)</li>
          </ul>
        </section>
      </div>
    </>
  );
}
