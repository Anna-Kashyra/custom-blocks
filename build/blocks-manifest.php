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
			'html' => false
		),
		'attributes' => array(
			'icon' => array(
				'type' => 'string',
				'default' => '⚡'
			),
			'title' => array(
				'type' => 'string',
				'default' => 'Feature Title'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Describe this feature'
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
				'text' => true,
				'background' => true
			),
			'spacing' => array(
				'padding' => true,
				'margin' => true
			),
			'typography' => array(
				'fontSize' => true
			)
		),
		'attributes' => array(
			'eyebrow' => array(
				'type' => 'string',
				'default' => 'Our advantages'
			),
			'title' => array(
				'type' => 'string',
				'default' => 'Powerful Features for Your Website'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Create amazing websites with flexible and reusable Gutenberg blocks.'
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
