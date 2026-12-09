
import { __ } from '@wordpress/i18n';

import {
	BlockControls,
	FontSizePicker,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	RichText,
	useBlockProps,
	useInnerBlocksProps,
	useSettings,
} from '@wordpress/block-editor';

import {
	BaseControl,
	Button,
	ColorPalette,
	PanelBody,
	RangeControl,
	SelectControl,
	ToolbarGroup,
	ToolbarButton,
} from '@wordpress/components';

import './editor.scss';

const ALLOWED_BLOCKS = [
	'custom/feature-item',
];

const TEMPLATE = [
	[
		'custom/feature-item',
		{
			icon: '⚡',
			title: 'Easy to Use',
			description: 'Create content quickly and easily.',
		},
	],
	[
		'custom/feature-item',
		{
			icon: '🎨',
			title: 'Flexible Design',
			description: 'Customize your website to match your brand.',
		},
	],
	[
		'custom/feature-item',
		{
			icon: '🚀',
			title: 'High Performance',
			description: 'Build fast and efficient websites.',
		},
	],
];

export default function Edit( { attributes, setAttributes, clientId } ) {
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
		imageId,
		imageUrl,
		imageAlt,
		layout,
		imageWidth,
		imageBorderRadius,
		itemsColumns,
		itemsGap,
	} = attributes;

	const [ themeColors ] = useSettings( 'color.palette' );

	const controlId = `feature-section-${clientId}`;

	const updateFontSize = ( attribute, value ) => {
		setAttributes( {
			[ attribute ]:
				typeof value === 'number' ? `${value}px` : value || '',
		} );
	};

	const blockProps = useBlockProps( {
		className: `feature-section feature-section--${layout} section`,
	} );

	const innerBlocksProps = useInnerBlocksProps(
		{
			className: 'feature-section__items',
			style: {
				display: 'grid',
				gridTemplateColumns: `repeat(${itemsColumns}, minmax(0, 1fr))`,
				gap: `${itemsGap}px`,
			},
		},
		{
			allowedBlocks: ALLOWED_BLOCKS,
			template: TEMPLATE,
			templateLock: false,
		}
	);

	const imageStyle = {
		width: `${imageWidth}%`,
		borderRadius: `${imageBorderRadius}px`,
	};

	const onSelectImage = ( media ) => {
		setAttributes( {
			imageId: media.id,
			imageUrl: media.url,
			imageAlt: media.alt || '',
		} );
	};

	const removeImage = () => {
		setAttributes( {
			imageId: undefined,
			imageUrl: '',
			imageAlt: '',
		} );
	};

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={__( 'Text Appearance', 'custom-blocks' )}
					initialOpen={true}
				>
					<SelectControl
						label={__( 'Text Alignment', 'custom-blocks' )}
						value={textAlignment}
						options={[
							{ label: 'Left', value: 'left' },
							{ label: 'Center', value: 'center' },
							{ label: 'Right', value: 'right' },
						]}
						onChange={( value ) =>
							setAttributes( { textAlignment: value } )
						}
					/>

					<BaseControl
						id={`${controlId}-eyebrow-color`}
						label={__( 'Eyebrow Color', 'custom-blocks' )}
					>
						<ColorPalette
							colors={themeColors || []}
							disableCustomColors
							value={eyebrowColor}
							onChange={( value ) =>
								setAttributes( {
									eyebrowColor: value || '',
								} )
							}
						/>
					</BaseControl>

					<BaseControl
						id={`${controlId}-eyebrow-font-size`}
						label={__( 'Eyebrow Font Size', 'custom-blocks' )}
					>
						<FontSizePicker
							value={eyebrowFontSize}
							withSlider
							fallbackFontSize={14}
							onChange={( value ) =>
								updateFontSize( 'eyebrowFontSize', value )
							}
						/>
					</BaseControl>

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
							fallbackFontSize={32}
							onChange={( value ) =>
								updateFontSize( 'titleFontSize', value )
							}
						/>
					</BaseControl>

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
								updateFontSize( 'descriptionFontSize', value )
							}
						/>
					</BaseControl>
				</PanelBody>

				<PanelBody
					title={__( 'Section Image', 'custom-blocks' )}
					initialOpen={false}
				>
					<MediaUploadCheck>
						<MediaUpload
							onSelect={onSelectImage}
							allowedTypes={[ 'image' ]}
							value={imageId}
							render={( { open } ) => (
								<Button
									variant="secondary"
									onClick={open}
								>
									{imageUrl
										? __( 'Replace Image', 'custom-blocks' )
										: __( 'Select Image', 'custom-blocks' )}
								</Button>
							)}
						/>
					</MediaUploadCheck>

					{imageUrl && (
						<div className="feature-section__image-preview">
							<img
								src={imageUrl}
								alt={imageAlt}
								style={imageStyle}
							/>

							<Button
								variant="tertiary"
								isDestructive
								onClick={removeImage}
							>
								{__( 'Remove Image', 'custom-blocks' )}
							</Button>
						</div>
					)}

					<RangeControl
						label={__( 'Image Width (%)', 'custom-blocks' )}
						value={imageWidth}
						onChange={( value ) =>
							setAttributes( { imageWidth: value } )
						}
						min={25}
						max={100}
						step={5}
					/>

					<RangeControl
						label={__( 'Image Border Radius (px)', 'custom-blocks' )}
						value={imageBorderRadius}
						onChange={( value ) =>
							setAttributes( { imageBorderRadius: value } )
						}
						min={0}
						max={50}
						step={1}
					/>

					<SelectControl
						label={__( 'Image Position', 'custom-blocks' )}
						value={layout}
						options={[
							{
								label: __( 'Image Left', 'custom-blocks' ),
								value: 'image-left',
							},
							{
								label: __( 'Image Right', 'custom-blocks' ),
								value: 'image-right',
							},
						]}
						onChange={( value ) =>
							setAttributes( { layout: value } )
						}
					/>
				</PanelBody>

				<PanelBody
					title={__( 'Feature Items Layout', 'custom-blocks' )}
					initialOpen={false}
				>
					<SelectControl
						label={__( 'Columns', 'custom-blocks' )}
						value={String( itemsColumns )}
						options={[
							{ label: '1 column', value: '1' },
							{ label: '2 columns', value: '2' },
							{ label: '3 columns', value: '3' },
						]}
						onChange={( value ) =>
							setAttributes( {
								itemsColumns: Number( value ),
							} )
						}
					/>

					<RangeControl
						label={__( 'Gap between items (px)', 'custom-blocks' )}
						value={itemsGap}
						onChange={( value ) =>
							setAttributes( { itemsGap: value } )
						}
						min={0}
						max={64}
						step={2}
					/>
				</PanelBody>
			</InspectorControls>

			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						icon="align-left"
						title={__( 'Image on the left', 'custom-blocks' )}
						isActive={layout === 'image-left'}
						onClick={() =>
							setAttributes( { layout: 'image-left' } )
						}
					/>

					<ToolbarButton
						icon="align-right"
						title={__( 'Image on the right', 'custom-blocks' )}
						isActive={layout === 'image-right'}
						onClick={() =>
							setAttributes( { layout: 'image-right' } )
						}
					/>
				</ToolbarGroup>
			</BlockControls>

			<section {...blockProps}>
				<div className="container">
					<div className="feature-section__media">
						{imageUrl ? (
							<img
								src={imageUrl}
								alt={imageAlt}
								style={imageStyle}
							/>
						) : (
							<MediaUploadCheck>
								<MediaUpload
									onSelect={onSelectImage}
									allowedTypes={[ 'image' ]}
									value={imageId}
									render={( { open } ) => (
										<Button
											variant="secondary"
											onClick={open}
										>
											{__( 'Select Image', 'custom-blocks' )}
										</Button>
									)}
								/>
							</MediaUploadCheck>
						)}
					</div>

					<div
						className="feature-section__content"
						style={{ textAlign: textAlignment }}
					>
						<RichText
							tagName="p"
							className="feature-section__eyebrow"
							value={eyebrow}
							onChange={( value ) =>
								setAttributes( { eyebrow: value } )
							}
							style={{
								color: eyebrowColor || undefined,
								fontSize: eyebrowFontSize || undefined,
							}}
							placeholder={__( 'Enter eyebrow...', 'custom-blocks' )}
						/>

						<RichText
							tagName="h2"
							className="feature-section__title"
							value={title}
							onChange={( value ) =>
								setAttributes( { title: value } )
							}
							style={{
								color: titleColor || undefined,
								fontSize: titleFontSize || undefined,
							}}
							placeholder={__( 'Enter section title...', 'custom-blocks' )}
						/>

						<RichText
							tagName="p"
							className="feature-section__description"
							value={description}
							onChange={( value ) =>
								setAttributes( { description: value } )
							}
							style={{
								color: descriptionColor || undefined,
								fontSize: descriptionFontSize || undefined,
							}}
							placeholder={__(
								'Enter section description...',
								'custom-blocks'
							)}
						/>

						<div {...innerBlocksProps} />
					</div>
				</div>
			</section>
		</>
	);
}
