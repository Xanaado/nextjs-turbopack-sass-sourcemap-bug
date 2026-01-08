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
            Each button below has styles defined in a <strong>separate SCSS file</strong>.
            When you inspect them in DevTools, the CSS source maps <strong>ALWAYS point to
            the FIRST <code>@use</code> import</strong> in <code>index.scss</code>, regardless
            of which file actually contains the styles.
          </p>
          <p style={{ padding: '12px', backgroundColor: '#fff3cd', border: '1px solid #ffc107', borderRadius: '4px' }}>
            <strong>🔍 Critical Finding:</strong> All source maps point to <code>empty-file.scss</code>
            because it's the <strong>first</strong> <code>@use</code> import. This file contains
            NO button or header styles, yet DevTools claims all styles come from it!
          </p>
          <p>
            <strong>Steps to reproduce:</strong>
          </p>
          <ol>
            <li>Open Chrome/Edge DevTools (F12)</li>
            <li>Right-click on any button below and select "Inspect"</li>
            <li>Look at the CSS rules in the Styles panel</li>
            <li>Click on the source file link next to the CSS rule</li>
            <li><strong>Notice:</strong> It always shows <code>empty-file.scss</code> instead of the correct button-*.scss file</li>
            <li>Try inspecting different buttons - they ALL incorrectly point to <code>empty-file.scss</code></li>
            <li>Inspect the header - it ALSO incorrectly points to <code>empty-file.scss</code></li>
          </ol>
        </section>

        <section className="demo-section">
          <h2>Test Buttons (Each From Different SCSS File)</h2>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '20px' }}>
            <button className="button-primary">Primary Button</button>
            <button className="button-secondary">Secondary Button</button>
            <button className="button-success">Success Button</button>
            <button className="button-danger">Danger Button</button>
          </div>
          <p style={{ fontSize: '14px', color: '#666' }}>
            <strong>Note:</strong> Each button uses a different class from a different file:
          </p>
          <ul style={{ fontSize: '14px', color: '#666' }}>
            <li><code>.button-primary</code> → <code>components/button-primary.scss</code></li>
            <li><code>.button-secondary</code> → <code>components/button-secondary.scss</code></li>
            <li><code>.button-success</code> → <code>components/button-success.scss</code></li>
            <li><code>.button-danger</code> → <code>components/button-danger.scss</code></li>
          </ul>
        </section>

        <section className="demo-section">
          <h2>Expected vs Actual Behavior</h2>
          <p style={{ marginBottom: '16px' }}>
            <strong>The Bug:</strong> All source maps point to <code style={{ backgroundColor: '#ffe4e6', padding: '2px 6px', borderRadius: '3px' }}>empty-file.scss</code> (the first @use import) instead of the actual source files.
          </p>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Component</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Expected Source</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Actual Source</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>Primary Button</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee', color: '#22c55e' }}>components/button-primary.scss:2 ✓</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee', color: '#ef4444', fontWeight: 'bold' }}>components/empty-file.scss:5 ❌</td>
              </tr>
              <tr>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>Secondary Button</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee', color: '#22c55e' }}>components/button-secondary.scss:2 ✓</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee', color: '#ef4444', fontWeight: 'bold' }}>components/empty-file.scss:5 ❌</td>
              </tr>
              <tr>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>Success Button</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee', color: '#22c55e' }}>components/button-success.scss:2 ✓</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee', color: '#ef4444', fontWeight: 'bold' }}>components/empty-file.scss:5 ❌</td>
              </tr>
              <tr>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>Danger Button</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee', color: '#22c55e' }}>components/button-danger.scss:2 ✓</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #eee', color: '#ef4444', fontWeight: 'bold' }}>components/empty-file.scss:5 ❌</td>
              </tr>
              <tr>
                <td style={{ padding: '12px' }}>Header</td>
                <td style={{ padding: '12px', color: '#22c55e' }}>components/header.scss:2 ✓</td>
                <td style={{ padding: '12px', color: '#ef4444', fontWeight: 'bold' }}>components/empty-file.scss:5 ❌</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="demo-section">
          <h2>Technical Details</h2>
          <ul>
            <li>Next.js: 16.1.1-canary.18</li>
            <li>Turbopack: Dev mode</li>
            <li>SASS: 1.97.0</li>
            <li>Using @use directives (not @import)</li>
            <li><strong>Bug:</strong> All 6 SCSS files incorrectly mapped to <code>empty-file.scss</code> (the first @use import)</li>
            <li><code>empty-file.scss</code> contains no button/header styles, just a placeholder class</li>
          </ul>
        </section>
      </div>
    </>
  );
}
