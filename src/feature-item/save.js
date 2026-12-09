/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, RichText } from '@wordpress/block-editor';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */

export default function save( { attributes } ) {
	const {
		icon,
		iconSize,
		title,
		description,
		titleColor,
		descriptionColor,
		titleFontSize,
		descriptionFontSize,
		backgroundColor,
		borderColor,
		borderWidth,
		borderStyle,
		borderRadius,
	} = attributes;

	const blockProps = useBlockProps.save( {
		className: 'feature-item',
		style: {
			backgroundColor: backgroundColor || undefined,
			borderColor: borderColor || undefined,
			borderWidth: `${borderWidth}px`,
			borderStyle: borderWidth > 0 ? borderStyle : 'none',
			borderRadius: `${borderRadius}px`,
		},
	} );

	return (
		<div {...blockProps}>
			<div
				className="feature-item__icon"
				style={{
					fontSize: iconSize,
				}}
			>
				{icon}
			</div>

			<RichText.Content
				tagName="h3"
				className="feature-item__title"
				value={title}
				style={{
					color: titleColor || undefined,
					fontSize: titleFontSize || undefined,
				}}
			/>

			<RichText.Content
				tagName="p"
				className="feature-item__description"
				value={description}
				style={{
					color: descriptionColor || undefined,
					fontSize: descriptionFontSize || undefined,
				}}
			/>
		</div>
	);
}
