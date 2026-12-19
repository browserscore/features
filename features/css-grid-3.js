export default {
	id: 'css-grid-3',
	title: 'CSS Grid Layout Module Level 3',
	link: 'css-grid-3',
	status: 'experimental',
	properties: {
		display: {
			link: '#grid-lanes-display',
			tests: ['grid-lanes', 'inline-grid-lanes'],
		},
		'flow-tolerance': {
			link: '#propdef-flow-tolerance',
			tests: ['normal', '0', '0px', '10px', '10%', 'infinite'],
		},
		'item-direction': {
			link: '#item-flow-axis',
			tests: ['auto', 'row', 'column', 'row-reverse', 'column-reverse'],
		},
		'item-wrap': {
			link: '#item-cross-axis',
			tests: [
				'auto',
				'nowrap',
				'wrap',
				'normal',
				'reverse',
				'wrap-reverse',
				'wrap normal',
				'wrap reverse',
			],
		},
		'item-pack': {
			link: '#item-pack',
			tests: ['normal', 'dense', 'balance', 'dense balance'],
		},
		'item-flow': {
			link: '#item-flow-shorthand',
			tests: [
				'row',
				'column',
				'row wrap',
				'column nowrap',
				'row wrap dense',
				'column wrap balance',
				'row wrap dense 10px',
			],
		},
	},
};
