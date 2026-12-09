<?php
// This file is generated. Do not modify it manually.
return array(
	'feature-item' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'custom/feature-item',
		'version' => '0.1.0',
		'title' => 'Feature Item',
		'category' => 'custom-blocks',
		'icon' => 'star-filled',
		'description' => 'An individual feature with an icon, title and description.',
		'textdomain' => 'custom-blocks',
		'parent' => array(
			'custom/feature-section'
		),
		'supports' => array(
			'html' => false,
			'spacing' => array(
				'padding' => true
			)
		),
		'attributes' => array(
			'icon' => array(
				'type' => 'string',
				'default' => '⚡'
			),
			'iconSize' => array(
				'type' => 'string',
				'default' => '32px'
			),
			'title' => array(
				'type' => 'string',
				'default' => 'Feature Title'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Describe this feature'
			),
			'titleColor' => array(
				'type' => 'string',
				'default' => ''
			),
			'descriptionColor' => array(
				'type' => 'string',
				'default' => ''
			),
			'titleFontSize' => array(
				'type' => 'string',
				'default' => '24px'
			),
			'descriptionFontSize' => array(
				'type' => 'string',
				'default' => '16px'
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => ''
			),
			'borderColor' => array(
				'type' => 'string',
				'default' => ''
			),
			'borderWidth' => array(
				'type' => 'number',
				'default' => 0
			),
			'borderStyle' => array(
				'type' => 'string',
				'default' => 'solid'
			),
			'borderRadius' => array(
				'type' => 'number',
				'default' => 0
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css'
	),
	'feature-section' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'custom/feature-section',
		'version' => '0.1.0',
		'title' => 'Feature Section',
		'category' => 'custom-blocks',
		'icon' => 'columns',
		'description' => 'A flexible section with image, content and feature items.',
		'textdomain' => 'custom-blocks',
		'supports' => array(
			'html' => false,
			'color' => array(
				'background' => true
			),
			'spacing' => array(
				'padding' => true,
				'margin' => true
			)
		),
		'attributes' => array(
			'eyebrow' => array(
				'type' => 'string',
				'default' => 'Our advantages'
			),
			'eyebrowColor' => array(
				'type' => 'string',
				'default' => ''
			),
			'eyebrowFontSize' => array(
				'type' => 'string',
				'default' => '14px'
			),
			'title' => array(
				'type' => 'string',
				'default' => 'Powerful Features for Your Website'
			),
			'titleColor' => array(
				'type' => 'string',
				'default' => ''
			),
			'titleFontSize' => array(
				'type' => 'string',
				'default' => '32px'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Create amazing websites with flexible and reusable Gutenberg blocks.'
			),
			'descriptionColor' => array(
				'type' => 'string',
				'default' => ''
			),
			'descriptionFontSize' => array(
				'type' => 'string',
				'default' => '16px'
			),
			'textAlignment' => array(
				'type' => 'string',
				'default' => 'left'
			),
			'imageId' => array(
				'type' => 'number'
			),
			'imageUrl' => array(
				'type' => 'string'
			),
			'imageAlt' => array(
				'type' => 'string'
			),
			'layout' => array(
				'type' => 'string',
				'default' => 'image-left'
			),
			'imageWidth' => array(
				'type' => 'number',
				'default' => 100
			),
			'imageBorderRadius' => array(
				'type' => 'number',
				'default' => 0
			),
			'itemsColumns' => array(
				'type' => 'number',
				'default' => 3
			),
			'itemsGap' => array(
				'type' => 'number',
				'default' => 24
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css'
	),
	'simple-text-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'custom/simple-text-block',
		'version' => '0.1.0',
		'title' => 'Simple Text Block',
		'category' => 'custom-blocks',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'color' => array(
				'background' => true
			),
			'typography' => array(
				'fontSize' => true
			),
			'spacing' => array(
				'padding' => true,
				'margin' => true
			)
		),
		'attributes' => array(
			'title' => array(
				'type' => 'string',
				'default' => 'Your title'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Your description'
			),
			'alignment' => array(
				'type' => 'string',
				'default' => 'left'
			),
			'titleColor' => array(
				'type' => 'string',
				'default' => ''
			),
			'descriptionColor' => array(
				'type' => 'string',
				'default' => ''
			),
			'titleFontSize' => array(
				'type' => 'string'
			),
			'descriptionFontSize' => array(
				'type' => 'string'
			)
		),
		'textdomain' => 'simple-text-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css'
	)
);
