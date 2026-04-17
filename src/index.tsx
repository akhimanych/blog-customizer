import { StrictMode, CSSProperties, useState } from 'react';
import { createRoot } from 'react-dom/client';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import { defaultArticleState } from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

// Находим корневой DOM-элемент, в который React будет рендерить приложение.
const container = document.getElementById('root') as HTMLDivElement;
const root = createRoot(container);

const App = () => {
	// Здесь хранятся текущие применённые стили статьи.
	const [articleStyles, setArticleStyles] = useState(defaultArticleState);

	// Формируем объект CSS-переменных.
	const appStyle = {
		'--font-family': articleStyles.fontFamilyOption.value,
		'--font-size': articleStyles.fontSizeOption.value,
		'--font-color': articleStyles.fontColor.value,
		'--container-width': articleStyles.contentWidth.value,
		'--bg-color': articleStyles.backgroundColor.value,
	} as CSSProperties;

	// Применяет новые настройки, которые пришли из формы.
	const handleArticleStyleChange = (values: typeof defaultArticleState) => {
		setArticleStyles(values);
	};

	// Сбрасывает настройки статьи к значениям по умолчанию.
	const resetArticleStyle = () => {
		setArticleStyles(defaultArticleState);
	};

	return (
		<main className={clsx(styles.main)} style={appStyle}>
			<ArticleParamsForm
				onSubmit={handleArticleStyleChange}
				initialValues={articleStyles}
				onReset={resetArticleStyle}
			/>

			<Article />
		</main>
	);
};

// Рендерим всё приложение в StrictMode.
root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
