import React, { FormEvent, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

import styles from './ArticleParamsForm.module.scss';

import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
	OptionType,
} from 'src/constants/articleProps';

// Пропсы формы настройки статьи.

type ArticleParamsFormProps = {
	onSubmit: (values: ArticleStateType) => void;
	initialValues: ArticleStateType;
	onReset: () => void;
};

export const ArticleParamsForm = ({
	onSubmit,
	initialValues,
	onReset,
}: ArticleParamsFormProps) => {
	// Состояние отвечает за открыта форма или закрыта.
	const [isOpen, setIsOpen] = useState(false);

	// Локальное состояние формы.
	const [formValues, setFormValues] = useState<ArticleStateType>(initialValues);

	// кликнули внутри формы или снаружи.
	const formRef = useRef<HTMLElement>(null);

	// синхронизируем локальное состояние формы с новыми значениями.
	useEffect(() => {
		setFormValues(initialValues);
	}, [initialValues]);

	// Закрываем форму при клике вне её области.
	useEffect(() => {
		const handleOutsideClick = (event: MouseEvent) => {
			if (!isOpen || !formRef.current) {
				return;
			}

			// Если клик был НЕ внутри формы — закрываем панель.
			if (!formRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};

		document.addEventListener('mousedown', handleOutsideClick);

		return () => {
			document.removeEventListener('mousedown', handleOutsideClick);
		};
	}, [isOpen]);

	// Открыть / закрыть форму по кнопке.
	const handleOpenToggle = () => {
		setIsOpen((prev) => !prev);
	};

	// Универсальный обработчик изменения любого поля формы.
	const handleFieldChange = (
		field: keyof ArticleStateType,
		value: OptionType
	) => {
		setFormValues((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	// При отправке формы применяем настройки в родительский компонент и закрываем панель.
	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onSubmit(formValues);
		setIsOpen(false);
	};

	// Сброс формы:
	const handleReset = () => {
		setFormValues(initialValues);
		onReset();
	};

	return (
		<>
			{/* Кнопка-стрелка открывает и закрывает панель настроек */}
			<ArrowButton isOpen={isOpen} onClick={handleOpenToggle} />

			{/* Боковая панель с формой */}
			<aside
				ref={formRef}
				className={clsx(styles.container, isOpen && styles.container_open)}>
				<form onSubmit={handleSubmit} className={styles.form}>
					<h2 className={styles.form__container}>Задайте параметры</h2>

					{/* Выбор семейства шрифта */}
					<Select
						title='Шрифт'
						selected={formValues.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(value) => handleFieldChange('fontFamilyOption', value)}
					/>

					{/* Выбор размера шрифта */}
					<RadioGroup
						name='fontSize'
						title='Размер шрифта'
						selected={formValues.fontSizeOption}
						options={fontSizeOptions}
						onChange={(value) => handleFieldChange('fontSizeOption', value)}
					/>

					{/* Выбор цвета текста */}
					<Select
						title='Цвет шрифта'
						selected={formValues.fontColor}
						options={fontColors}
						onChange={(value) => handleFieldChange('fontColor', value)}
					/>

					{/* Разделитель между группами настроек */}
					<Separator />

					{/* Выбор цвета фона */}
					<Select
						title='Цвет фона'
						selected={formValues.backgroundColor}
						options={backgroundColors}
						onChange={(value) => handleFieldChange('backgroundColor', value)}
					/>

					{/* Выбор ширины контейнера статьи */}
					<Select
						title='Ширина контента'
						selected={formValues.contentWidth}
						options={contentWidthArr}
						onChange={(value) => handleFieldChange('contentWidth', value)}
					/>

					{/* Кнопки управления формой */}
					<div className={styles.bottomContainer}>
						<Button
							onClick={handleReset}
							title='Сбросить'
							htmlType='reset'
							type='clear'
						/>

						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
