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
import {
	FontSizePicker,
	InspectorControls,
	RichText,
	useBlockProps,
	useSettings,
} from '@wordpress/block-editor';

import {
	BaseControl,
	ColorPalette,
	PanelBody,
	SelectControl,
} from '@wordpress/components';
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
 * @param {Object} props Block edit props.
 * @return {Element} Element to render.
 */
export default function Edit( props ) {
	const { attributes, setAttributes, clientId } = props;
	const controlId = `simple-text-block-${clientId}`;

	const {
		title,
		description,
		alignment,
		titleColor,
		descriptionColor,
		titleFontSize,
		descriptionFontSize,
	} = attributes;

	const [ themeColors ] = useSettings( 'color.palette' );

	const blockProps = useBlockProps( {
		style: {
			textAlign: alignment,
		},
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody title={__( 'Text Settings', 'simple-text-block' )}>
					<SelectControl
						label={__( 'Text Alignment', 'simple-text-block' )}
						value={alignment}
						options={[
							{ label: 'Left', value: 'left' },
							{ label: 'Center', value: 'center' },
							{ label: 'Right', value: 'right' },
						]}
						onChange={( newAlignment ) =>
							setAttributes( { alignment: newAlignment } )
						}
					/>
				</PanelBody>
				<PanelBody
					title={__( 'Heading Appearance', 'simple-text-block' )}
					initialOpen={false}
				>
					<BaseControl
						id={`${controlId}-title-color`}
						label={__( 'Heading color', 'simple-text-block' )}
					>
						<ColorPalette
							colors={themeColors || []}
							disableCustomColors
							value={titleColor}
							onChange={( value ) =>
								setAttributes( { titleColor: value || '' } )
							}
						/>
					</BaseControl>
					<BaseControl
						id={`${controlId}-title-font-size`}
						label={__( 'Heading font size', 'simple-text-block' )}
					>
						<FontSizePicker
							value={titleFontSize}
							withSlider
							fallbackFontSize={32}
							onChange={( value ) =>
								setAttributes( {
									titleFontSize:
										typeof value === 'number'
											? `${value}px`
											: value,
								} )
							}
						/>
					</BaseControl>
				</PanelBody>
				<PanelBody
					title={__( 'Text Appearance', 'simple-text-block' )}
					initialOpen={false}
				>
					<BaseControl
						id={`${controlId}-text-color`}
						label={__( 'Text color', 'simple-text-block' )}
					>
						<ColorPalette
							colors={themeColors || []}
							disableCustomColors
							value={descriptionColor}
							onChange={( value ) =>
								setAttributes( {
									descriptionColor: value || '',
								} )
							}
						/>
					</BaseControl>
					<BaseControl
						id={`${controlId}-text-font-size`}
						label={__( 'Text font size', 'simple-text-block' )}
					>
						<FontSizePicker
							value={descriptionFontSize}
							withSlider
							fallbackFontSize={16}
							onChange={( value ) =>
								setAttributes( {
									descriptionFontSize:
										typeof value === 'number'
											? `${value}px`
											: value,
								} )
							}
						/>
					</BaseControl>
				</PanelBody>
			</InspectorControls>
			<section {...blockProps}>
				<div className="container">
					<RichText
						tagName="h2"
						style={{
							color: titleColor || undefined,
							fontSize: titleFontSize || undefined,
						}}
						value={title}
						onChange={( newTitle ) =>
							setAttributes( { title: newTitle } )
						}
						placeholder="Enter title..."
					/>

					<RichText
						tagName="p"
						style={{
							color: descriptionColor || undefined,
							fontSize: descriptionFontSize || undefined,
						}}
						value={description}
						onChange={( newDescription ) =>
							setAttributes( { description: newDescription } )
						}
						placeholder="Enter description..."
					/>
				</div>
			</section>
		</>
	);
}