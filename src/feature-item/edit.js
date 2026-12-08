/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';
/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, RichText, InspectorControls } from '@wordpress/block-editor';

import { PanelBody, TextControl } from '@wordpress/components';
/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const { icon, title, description } = attributes;

	const blockProps = useBlockProps( {
		className: 'feature-item'
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody title="Feature Settings">
					<TextControl
						label="Icon"
						value={icon}
						onChange={( value ) =>
							setAttributes( { icon: value } )
						}
						help="Enter an emoji or a symbol."
					/>
				</PanelBody>
			</InspectorControls>
			<div {...blockProps}>
				<div className="feature-item__icon">
					{icon}
				</div>

				<div className="feature-item__content">
					<RichText
						tagName="h3"
						className="feature-item__title"
						value={title}
						onChange={( value ) =>
							setAttributes( { title: value } )
						}
						placeholder="Enter feature title..."
					/>

					<RichText
						tagName="p"
						className="feature-item__description"
						value={description}
						onChange={( value ) =>
							setAttributes( { description: value } )
						}
						placeholder="Enter feature description..."
					/>
				</div>
			</div>
		</>
	);
}
