export default {
	id: 'selectors-5',
	title: 'Selectors Level 5',
	link: 'selectors-5',
	status: 'experimental',
	selectors: {
		':local-link': {
			link: '#local-pseudo',
			tests: ':local-link',
		},
		':local-link()': {
			link: '#local-pseudo',
			tests: [':local-link(0)', ':local-link(1)', ':local-link(2)'],
		},
		':blank': {
			link: '#blank',
			tests: ':blank',
		},
		':current': {
			link: '#the-current-pseudo',
			tests: ':current',
		},
		':current()': {
			link: '#the-current-pseudo',
			tests: ':current(p, li, dt, dd)',
		},
		':past': {
			link: '#the-past-pseudo',
			tests: ':past',
		},
		':future': {
			link: '#the-future-pseudo',
			tests: ':future',
		},
		':state()': {
			link: '#custom-state',
			tests: [':state(stuck)'],
		},
		':interest-source': {
			link: '#selectordef-interest-source',
			tests: [':interest-source'],
		},
		':interest-target': {
			link: '#selectordef-interest-target',
			tests: [':interest-target'],
		},
		':heading': {
			link: '#heading-pseudo',
			tests: [':heading'],
		},
		':heading()': {
			link: '#heading-functional-pseudo',
			tests: [':heading(1)', ':heading(1, 2)', ':heading(2n)', ':heading(1, 3, 5)'],
		},
		'||': {
			link: '#the-column-combinator',
			tests: 'foo || bar',
		},
		':nth-col()': {
			link: '#the-nth-col-pseudo',
			tests: [
				':nth-col(even)',
				':nth-col(odd)',
				':nth-col(n)',
				':nth-col(-n)',
				':nth-col(0n)',
				':nth-col(1)',
				':nth-col(-1)',
				':nth-col(0)',
				':nth-col(n+1)',
				':nth-col(3n+1)',
				':nth-col(3n + 1)',
				':nth-col(-n+1)',
				':nth-col(3n-1)',
			],
		},
		':nth-last-col()': {
			link: '#the-nth-last-col-pseudo',
			tests: [
				':nth-last-col(even)',
				':nth-last-col(odd)',
				':nth-last-col(n)',
				':nth-last-col(-n)',
				':nth-last-col(0n)',
				':nth-last-col(1)',
				':nth-last-col(-1)',
				':nth-last-col(0)',
				':nth-last-col(n+1)',
				':nth-last-col(3n+1)',
				':nth-last-col(3n + 1)',
				':nth-last-col(-n+1)',
				':nth-last-col(3n-1)',
			],
		},
		'Reference selector': {
			link: '#idref-combinators',
			tests: ['label /for/ input'],
		},
	},
};
