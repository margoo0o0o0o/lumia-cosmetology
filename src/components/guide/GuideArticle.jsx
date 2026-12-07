import RichText from './RichText.jsx';
import SkinPicker from './SkinPicker.jsx';
import SymptomsQuiz from './SymptomsQuiz.jsx';
import './GuideArticle.css';

function Block({ block }) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p>
          <RichText parts={block.parts} />
        </p>
      );

    case 'trio':
      return (
        <ul className="article-trio">
          {block.items.map((item) => (
            <li key={item.title} className="article-trio__item">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      );

    case 'table':
      return (
        <div className="article-table">
          <table>
            <caption className="visually-hidden">{block.caption}</caption>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([name, text]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'list':
      return (
        <ul className="article-list">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );

    case 'habits':
      return (
        <ol className="article-habits">
          {block.items.map((item) => (
            <li key={item.lead} className="article-habits__item">
              <p>
                <strong>{item.lead}</strong> {item.text}
              </p>
            </li>
          ))}
        </ol>
      );

    case 'note':
      return (
        <blockquote className={`article-note${block.tone ? ` article-note--${block.tone}` : ''}`}>
          <p>
            <RichText parts={block.parts} />
          </p>
        </blockquote>
      );

    case 'picker':
      return <SkinPicker />;

    case 'quiz':
      return <SymptomsQuiz />;

    default:
      return null;
  }
}

export default function GuideArticle({ article, number }) {
  const titleId = `${article.id}-title`;

  return (
    <article
      id={article.id}
      className={`article article--${article.tone}`}
      aria-labelledby={titleId}
    >
      <div className="article__head">
        <span className="tag">{article.label}</span>
        <span className="article__num">Статья {String(number).padStart(2, '0')}</span>
      </div>
      <h2 id={titleId} className="article__title">
        {article.title}
      </h2>
      {article.blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </article>
  );
}
