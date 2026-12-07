<?php
// This file is generated. Do not modify it manually.
return array(
	'simple-text-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'learning/simple-text-block',
		'version' => '0.1.0',
		'title' => 'Simple Text Block',
		'category' => 'learning-blocks',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'color' => array(
				'text' => true,
				'background' => true
			),
			'typography' => array(
				'fontSize' => true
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
			)
		),
		'textdomain' => 'simple-text-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css'
	)
);
