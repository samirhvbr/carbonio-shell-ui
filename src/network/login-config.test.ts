/*
 * SPDX-FileCopyrightText: 2026 Zextras <https://www.zextras.com>
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 */
import { loginConfig } from './login-config';
import { useLoginConfigStore } from '../store/login/store';

describe('Blue3 login configuration', () => {
	beforeEach(() => {
		document.head.innerHTML = '<link id="favicon" rel="icon">';
	});

	it('keeps Blue3 defaults when the configuration service is unavailable', async () => {
		vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Unavailable'));
		await loginConfig();
		expect(document.title).toBe('Blue3');
		expect(useLoginConfigStore.getState()).toMatchObject({ loaded: true, isCarbonioCE: true });
		expect(document.getElementById('favicon')).toHaveAttribute('href', 'favicon.png');
	});

	it('uses Blue3 for empty server branding', async () => {
		vi.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({ carbonioWebUiTitle: '', carbonioWebUiFavicon: '' })
		);
		await loginConfig();
		expect(document.title).toBe('Blue3');
		expect(document.getElementById('favicon')).toHaveAttribute('href', 'favicon.png');
	});

	it('keeps explicit domain titles and favicons', async () => {
		vi.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				carbonioWebUiTitle: 'Domain mail',
				carbonioWebUiFavicon: 'https://example.test/favicon.png'
			})
		);
		await loginConfig();
		expect(document.title).toBe('Domain mail');
		expect(document.getElementById('favicon')).toHaveAttribute(
			'href',
			'https://example.test/favicon.png'
		);
	});
});
