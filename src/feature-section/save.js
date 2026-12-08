/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import {
	InnerBlocks,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';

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
		eyebrow,
		title,
		description,
		imageUrl,
		imageAlt,
		layout,
	} = attributes;

	const blockProps = useBlockProps.save( {
		className: `feature-section feature-section--${layout}`,
	} );

	return (
		<section {...blockProps}>
			<div className="container">
				{imageUrl && (
					<div className="feature-section__media">
						<img
							src={imageUrl}
							alt={imageAlt}
						/>
					</div>
				)}

				<div className="feature-section__content">
					<RichText.Content
						tagName="p"
						className="feature-section__eyebrow"
						value={eyebrow}
					/>

					<RichText.Content
						tagName="h2"
						className="feature-section__title"
						value={title}
					/>

					<RichText.Content
						tagName="p"
						className="feature-section__description"
						value={description}
					/>

					<div className="feature-section__items">
						<InnerBlocks.Content />
					</div>
				</div>
			</div>
		</section>
	);
}
