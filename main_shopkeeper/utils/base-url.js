function normalizeBaseUrl(url) {
	if (typeof url !== 'string' || !url) {
		return '';
	}
	return url.replace(/^http:\/\/localhost(?=[:/]|$)/i, 'http://127.0.0.1');
}

module.exports = {
	normalizeBaseUrl
};
