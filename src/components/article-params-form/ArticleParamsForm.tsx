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
	const [isFormOpen, setIsFormOpen] = useState(false);
	const [formValues, setFormValues] = useState<ArticleStateType>(initialValues);
	const formRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		setFormValues(initialValues);
	}, [initialValues]);

	useEffect(() => {
		if (!isFormOpen) {
			return;
		}

		const handleOutsideClick = (event: MouseEvent) => {
			if (!formRef.current) {
				return;
			}

			if (!formRef.current.contains(event.target as Node)) {
				setIsFormOpen(false);
			}
		};

		document.addEventListener('mousedown', handleOutsideClick, true);

		return () => {
			document.removeEventListener('mousedown', handleOutsideClick, true);
		};
	}, [isFormOpen]);

	const handleOpenToggle = () => {
		setIsFormOpen((prev) => !prev);
	};

	const handleFieldChange = (
		field: keyof ArticleStateType,
		value: OptionType
	) => {
		setFormValues((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onSubmit(formValues);
		setIsFormOpen(false);
	};

	const handleReset = () => {
		setFormValues(initialValues);
		onReset();
	};

	return (
		<div ref={formRef} className={styles.wrapper}>
			<ArrowButton isOpen={isFormOpen} onClick={handleOpenToggle} />

			<aside
				className={clsx(styles.container, isFormOpen && styles.container_open)}>
				<form onSubmit={handleSubmit} className={styles.form}>
					<h2 className={styles.form__container}>Задайте параметры</h2>

					<Select
						title='Шрифт'
						selected={formValues.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(value) => handleFieldChange('fontFamilyOption', value)}
					/>

					<RadioGroup
						name='fontSize'
						title='Размер шрифта'
						selected={formValues.fontSizeOption}
						options={fontSizeOptions}
						onChange={(value) => handleFieldChange('fontSizeOption', value)}
					/>

					<Select
						title='Цвет шрифта'
						selected={formValues.fontColor}
						options={fontColors}
						onChange={(value) => handleFieldChange('fontColor', value)}
					/>

					<Separator />

					<Select
						title='Цвет фона'
						selected={formValues.backgroundColor}
						options={backgroundColors}
						onChange={(value) => handleFieldChange('backgroundColor', value)}
					/>

					<Select
						title='Ширина контента'
						selected={formValues.contentWidth}
						options={contentWidthArr}
						onChange={(value) => handleFieldChange('contentWidth', value)}
					/>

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
		</div>
	);
};
