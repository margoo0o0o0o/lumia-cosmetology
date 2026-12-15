import AdminField from './AdminField.jsx';
import ConfirmDelete from './ConfirmDelete.jsx';
import { newId } from '../../utils/newId.js';
import './AboutTab.css';

export default function AboutTab({ stories, setStories, onToast }) {
  const update = (id, key, value) =>
    setStories((prev) => prev.map((story) => (story.id === id ? { ...story, [key]: value } : story)));

  const addStory = () => {
    setStories((prev) => [...prev, { id: newId('story'), label: '', title: '', text: '' }]);
    onToast('Карточка добавлена в конец списка');
  };

  const removeStory = (id) => {
    setStories((prev) => prev.filter((story) => story.id !== id));
    onToast('Карточка удалена');
  };

  return (
    <>
      <div className="adm-head">
        <h1 id="adm-title">Истории «Обо мне»</h1>
        <button type="button" className="btn" onClick={addStory}>
          + Добавить карточку
        </button>
        <p>Карточки показываются на странице «Обо мне» в виде сторис в том же порядке, что и здесь.</p>
      </div>

      {stories.length === 0 ? (
        <p className="adm-empty">Карточек пока нет.</p>
      ) : (
        <ol className="adm-stories">
          {stories.map((story, index) => (
            <li key={story.id} className="adm-story">
              <div className="adm-story__photo" aria-hidden="true">
                + Фото
              </div>

              <div className="adm-story__body">
                <AdminField
                  label="Метка на фото (год или слово)"
                  value={story.label}
                  onChange={(value) => update(story.id, 'label', value)}
                />
                <AdminField
                  label="Заголовок"
                  value={story.title}
                  onChange={(value) => update(story.id, 'title', value)}
                />
                <AdminField
                  label="Описание"
                  value={story.text}
                  onChange={(value) => update(story.id, 'text', value)}
                  rows={3}
                />
              </div>

              <div className="adm-story__actions">
                <ConfirmDelete label={`карточка ${index + 1}${story.title ? `: ${story.title}` : ''}`} onConfirm={() => removeStory(story.id)} />
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
