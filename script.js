
// Basic script to show that script.js is loaded and working
document.addEventListener('DOMContentLoaded', () => {
	const statusEl = document.getElementById('status');
	const button = document.getElementById('clickMe');

	if (!statusEl || !button) {
		console.error('Expected DOM elements not found');
		return;
	}

	statusEl.textContent = 'Script loaded successfully.';
	console.log('script.js loaded: DOMContentLoaded fired');

	button.addEventListener('click', () => {
		statusEl.textContent = 'Button clicked — all good!';
		console.log('Button clicked');
	});
});
