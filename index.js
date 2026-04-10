const eejs = require('ep_etherpad-lite/node/eejs');

// Hook: called after Express is set up — lets us register a middleware
// that injects into the rendered HTML.
exports.expressCreateServer = (hookName, { app, settings }) => {
	const css = settings.ep_custom_css;

	// Nothing configured — bail silently.
	if (!css || typeof css !== 'string' || !css.trim()) return;

	const tag = `<style data-source="ep_custom_css">\n${css}\n</style>`;

	// Intercept responses and inject before </head>
	app.use((req, res, next) => {
		const originalSend = res.send.bind(res);

		res.send = (body) => {
			if (
				typeof body === 'string' &&
				res.getHeader('content-type')?.includes('text/html') &&
				body.includes('</head>')
			) {
				body = body.replace('</head>', `${tag}\n</head>`);
			}
			return originalSend(body);
		};

		next();
	});
};

exports.eejsBlock_styles = (hookName, { app, settings }) => {
	const css = args.settings?.ep_custom_css;

	if (css && typeof css === 'string' && css.trim()) {
		args.content += eejs.require(
			'ep_custom_css/templates/custom_css.ejs',
			{ css },
			module
		);
	}

	return cb();
};
