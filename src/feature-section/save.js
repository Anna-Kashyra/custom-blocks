
import {
	InnerBlocks,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const {
		eyebrow,
		eyebrowColor,
		eyebrowFontSize,
		title,
		titleColor,
		titleFontSize,
		description,
		descriptionColor,
		descriptionFontSize,
		textAlignment,
		imageUrl,
		imageAlt,
		layout,
		imageWidth,
		imageBorderRadius,
		itemsColumns,
		itemsGap,
	} = attributes;

	const blockProps = useBlockProps.save( {
		className: `feature-section feature-section--${layout} section`,
	} );

	const imageStyle = {
		width: `${imageWidth}%`,
		borderRadius: `${imageBorderRadius}px`,
	};

	const itemsStyle = {
		display: 'grid',
		gridTemplateColumns: `repeat(${itemsColumns}, minmax(0, 1fr))`,
		gap: `${itemsGap}px`,
	};

	return (
		<section {...blockProps}>
			<div className="container">
				{imageUrl && (
					<div className="feature-section__media">
						<img
							src={imageUrl}
							alt={imageAlt}
							style={imageStyle}
						/>
					</div>
				)}

				<div
					className="feature-section__content"
					style={{ textAlign: textAlignment }}
				>
					<RichText.Content
						tagName="p"
						className="feature-section__eyebrow"
						value={eyebrow}
						style={{
							color: eyebrowColor || undefined,
							fontSize: eyebrowFontSize || undefined,
						}}
					/>

					<RichText.Content
						tagName="h2"
						className="feature-section__title"
						value={title}
						style={{
							color: titleColor || undefined,
							fontSize: titleFontSize || undefined,
						}}
					/>

					<RichText.Content
						tagName="p"
						className="feature-section__description"
						value={description}
						style={{
							color: descriptionColor || undefined,
							fontSize: descriptionFontSize || undefined,
						}}
					/>

					<div
						className="feature-section__items"
						style={itemsStyle}
					>
						<InnerBlocks.Content />
					</div>
				</div>
			</div>
		</section>
	);
}
