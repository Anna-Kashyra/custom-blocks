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
	RangeControl,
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
export default function Edit( { attributes, setAttributes, clientId } ) {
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

	const [ themeColors ] = useSettings( 'color.palette' );

	const controlId = `feature-item-${clientId}`;

	const updateFontSize = ( attribute, value ) => {
		setAttributes( {
			[ attribute ]:
				typeof value === 'number' ? `${value}px` : value || '',
		} );
	};

	const blockProps = useBlockProps( {
		className: 'feature-item',
		style: {
			backgroundColor: backgroundColor || undefined,
			borderColor: borderColor || undefined,
			borderWidth: `${borderWidth}px`,
			borderStyle: borderWidth > 0 ? borderStyle : 'none',
			borderRadius: `${borderRadius}px`,
		},
	} );

	const iconOptions = [
		{ label: '⚡ Lightning', value: '⚡' },
		{ label: '⭐ Star', value: '⭐' },
		{ label: '🚀 Rocket', value: '🚀' },
		{ label: '💡 Light bulb', value: '💡' },
		{ label: '🎯 Target', value: '🎯' },
		{ label: '❤️ Heart', value: '❤️' },
		{ label: '🔥 Fire', value: '🔥' },
		{ label: '✓ Check', value: '✓' },
	];

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={__( 'Icon Settings', 'custom-blocks' )}
					initialOpen={true}
				>
					<SelectControl
						label={__( 'Icon', 'custom-blocks' )}
						value={icon}
						options={iconOptions}
						onChange={( value ) =>
							setAttributes( { icon: value } )
						}
					/>

					<RangeControl
						label={__( 'Icon Size (px)', 'custom-blocks' )}
						value={parseInt( iconSize, 10 ) || 32}
						onChange={( value ) =>
							setAttributes( {
								iconSize: `${value}px`,
							} )
						}
						min={16}
						max={96}
						step={2}
					/>
				</PanelBody>

				<PanelBody
					title={__( 'Title Appearance', 'custom-blocks' )}
					initialOpen={false}
				>
					<BaseControl
						id={`${controlId}-title-color`}
						label={__( 'Title Color', 'custom-blocks' )}
					>
						<ColorPalette
							colors={themeColors || []}
							disableCustomColors
							value={titleColor}
							onChange={( value ) =>
								setAttributes( {
									titleColor: value || '',
								} )
							}
						/>
					</BaseControl>

					<BaseControl
						id={`${controlId}-title-font-size`}
						label={__( 'Title Font Size', 'custom-blocks' )}
					>
						<FontSizePicker
							value={titleFontSize}
							withSlider
							fallbackFontSize={24}
							onChange={( value ) =>
								updateFontSize( 'titleFontSize', value )
							}
						/>
					</BaseControl>
				</PanelBody>

				<PanelBody
					title={__( 'Description Appearance', 'custom-blocks' )}
					initialOpen={false}
				>
					<BaseControl
						id={`${controlId}-description-color`}
						label={__( 'Description Color', 'custom-blocks' )}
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
						id={`${controlId}-description-font-size`}
						label={__( 'Description Font Size', 'custom-blocks' )}
					>
						<FontSizePicker
							value={descriptionFontSize}
							withSlider
							fallbackFontSize={16}
							onChange={( value ) =>
								updateFontSize(
									'descriptionFontSize',
									value
								)
							}
						/>
					</BaseControl>
				</PanelBody>

				<PanelBody
					title={__( 'Item Appearance', 'custom-blocks' )}
					initialOpen={false}
				>
					<BaseControl
						id={`${controlId}-background-color`}
						label={__( 'Background Color', 'custom-blocks' )}
					>
						<ColorPalette
							colors={themeColors || []}
							disableCustomColors
							value={backgroundColor}
							onChange={( value ) =>
								setAttributes( {
									backgroundColor: value || '',
								} )
							}
						/>
					</BaseControl>

					<BaseControl
						id={`${controlId}-border-color`}
						label={__( 'Border Color', 'custom-blocks' )}
					>
						<ColorPalette
							colors={themeColors || []}
							disableCustomColors
							value={borderColor}
							onChange={( value ) =>
								setAttributes( {
									borderColor: value || '',
								} )
							}
						/>
					</BaseControl>

					<RangeControl
						label={__( 'Border Width (px)', 'custom-blocks' )}
						value={borderWidth}
						onChange={( value ) =>
							setAttributes( { borderWidth: value } )
						}
						min={0}
						max={10}
						step={1}
					/>

					<SelectControl
						label={__( 'Border Style', 'custom-blocks' )}
						value={borderStyle}
						options={[
							{ label: 'Solid', value: 'solid' },
							{ label: 'Dashed', value: 'dashed' },
							{ label: 'Dotted', value: 'dotted' },
						]}
						onChange={( value ) =>
							setAttributes( { borderStyle: value } )
						}
					/>

					<RangeControl
						label={__( 'Border Radius (px)', 'custom-blocks' )}
						value={borderRadius}
						onChange={( value ) =>
							setAttributes( { borderRadius: value } )
						}
						min={0}
						max={50}
						step={1}
					/>
				</PanelBody>
			</InspectorControls>

			<div {...blockProps}>
				<div
					className="feature-item__icon"
					style={{
						fontSize: iconSize,
					}}
				>
					{icon}
				</div>

				<RichText
					tagName="h3"
					className="feature-item__title"
					value={title}
					onChange={( value ) =>
						setAttributes( { title: value } )
					}
					style={{
						color: titleColor || undefined,
						fontSize: titleFontSize || undefined,
					}}
					placeholder={__( 'Enter title...', 'custom-blocks' )}
				/>

				<RichText
					tagName="p"
					className="feature-item__description"
					value={description}
					onChange={( value ) =>
						setAttributes( { description: value } )
					}
					style={{
						color: descriptionColor || undefined,
						fontSize: descriptionFontSize || undefined,
					}}
					placeholder={__(
						'Enter description...',
						'custom-blocks'
					)}
				/>
			</div>
		</>
	);
}
