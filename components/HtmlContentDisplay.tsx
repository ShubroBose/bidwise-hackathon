interface HtmlContentDisplayProps {
  content: string;
  className?: string;
}

export default function HtmlContentDisplay({
  content,
  className = "",
}: HtmlContentDisplayProps) {
  return (
    <div
      className={`html-content-display ${className}`}
      dangerouslySetInnerHTML={{ __html: content }}
      style={{
        fontSize: "14px",
        lineHeight: "1.6",
      }}
    />
  );
}

export const htmlContentStyles = `
  .html-content-display h1 {
    font-size: 2em;
    margin: 20px 0 10px 0;
    font-weight: bold;
    color: #1a1a1a;
  }

  .html-content-display h2 {
    font-size: 1.5em;
    margin: 16px 0 8px 0;
    font-weight: bold;
    color: #2a2a2a;
  }

  .html-content-display h3 {
    font-size: 1.2em;
    margin: 12px 0 6px 0;
    font-weight: bold;
    color: #3a3a3a;
  }

  .html-content-display p {
    margin: 10px 0;
    color: #333;
  }

  .html-content-display ul,
  .html-content-display ol {
    margin: 10px 0;
    padding-left: 30px;
    color: #333;
  }

  .html-content-display li {
    margin: 5px 0;
  }

  .html-content-display table {
    border-collapse: collapse;
    width: 100%;
    margin: 15px 0;
    background-color: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  .html-content-display table th {
    background-color: #f0f0f0;
    padding: 12px;
    border: 1px solid #ddd;
    font-weight: bold;
    text-align: left;
    color: #333;
  }

  .html-content-display table td {
    padding: 10px 12px;
    border: 1px solid #ddd;
    color: #333;
  }

  .html-content-display table tr:nth-child(even) {
    background-color: #f9f9f9;
  }

  .html-content-display table tr:hover {
    background-color: #f5f5f5;
  }

  .html-content-display blockquote {
    border-left: 4px solid #ddd;
    padding-left: 16px;
    margin: 10px 0;
    color: #666;
    font-style: italic;
  }

  .html-content-display code {
    background-color: #f4f4f4;
    padding: 2px 6px;
    border-radius: 3px;
    font-family: "Courier New", monospace;
    color: #d63384;
  }

  .html-content-display pre {
    background-color: #f4f4f4;
    padding: 12px;
    border-radius: 4px;
    overflow-x: auto;
    margin: 10px 0;
  }

  .html-content-display pre code {
    color: #333;
    background: none;
    padding: 0;
  }

  .html-content-display img {
    max-width: 100%;
    height: auto;
    margin: 10px 0;
    border-radius: 4px;
  }

  .html-content-display strong {
    font-weight: bold;
  }

  .html-content-display em {
    font-style: italic;
  }

  .html-content-display a {
    color: #0066cc;
    text-decoration: none;
  }

  .html-content-display a:hover {
    text-decoration: underline;
  }
`;
