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
	BlockControls,
	InnerBlocks,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';

import {
	Button,
	PanelBody,
	SelectControl,
	ToolbarGroup,
	ToolbarButton,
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
 * @return {Element} Element to render.
 */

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

export default function Edit( { attributes, setAttributes } ) {
	const {
		eyebrow,
		title,
		description,
		imageId,
		imageUrl,
		imageAlt,
		layout,
	} = attributes;

	const blockProps = useBlockProps( {
		className: `feature-section feature-section--${layout} section`,
	} );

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
				<PanelBody title="Section Settings">
					<SelectControl
						label="Image Position"
						value={layout}
						options={[
							{
								label: 'Image Left',
								value: 'image-left',
							},
							{
								label: 'Image Right',
								value: 'image-right',
							},
						]}
						onChange={( value ) =>
							setAttributes( { layout: value } )
						}
					/>
				</PanelBody>

				<PanelBody title="Section Image">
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
										? 'Replace Image'
										: 'Select Image'
									}
								</Button>
							)}
						/>
					</MediaUploadCheck>

					{imageUrl && (
						<div className="feature-section__image-preview">
							<img
								src={imageUrl}
								alt={imageAlt}
							/>

							<Button
								variant="tertiary"
								isDestructive
								onClick={removeImage}
							>
								Remove Image
							</Button>
						</div>
					)}
				</PanelBody>
			</InspectorControls>

			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						icon="align-left"
						title="Image on the left"
						isActive={layout === 'image-left'}
						onClick={() =>
							setAttributes( { layout: 'image-left' } )
						}
					/>

					<ToolbarButton
						icon="align-right"
						title="Image on the right"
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
											Select Image
										</Button>
									)}
								/>
							</MediaUploadCheck>
						)}
					</div>

					<div className="feature-section__content">
						<RichText
							tagName="p"
							className="feature-section__eyebrow"
							value={eyebrow}
							onChange={( value ) =>
								setAttributes( { eyebrow: value } )
							}
							placeholder="Enter eyebrow..."
						/>

						<RichText
							tagName="h2"
							className="feature-section__title"
							value={title}
							onChange={( value ) =>
								setAttributes( { title: value } )
							}
							placeholder="Enter section title..."
						/>

						<RichText
							tagName="p"
							className="feature-section__description"
							value={description}
							onChange={( value ) =>
								setAttributes( { description: value } )
							}
							placeholder="Enter section description..."
						/>

						<div className="feature-section__items">
							<InnerBlocks
								allowedBlocks={ALLOWED_BLOCKS}
								template={TEMPLATE}
								templateLock={false}
							/>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
