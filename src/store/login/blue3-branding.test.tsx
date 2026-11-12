/*
 * SPDX-FileCopyrightText: 2026 Zextras <https://www.zextras.com>
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 */
import { renderHook } from '@testing-library/react';

import { useLogo } from './hooks';
import { useLoginConfigStore } from './store';
import logoBlue3Dark from '../../../assets/blue3-marca-branca.png';
import logoBlue3 from '../../../assets/blue3-marca.png';
import * as darkMode from '../../dark-mode/use-dark-mode';

describe('Blue3 logo defaults', () => {
	it.each([false, true])('uses the matching Blue3 logo with dark mode %s', (enabled) => {
		vi.spyOn(darkMode, 'useDarkMode').mockReturnValue({
			darkModeEnabled: enabled,
			darkReaderStatus: enabled ? 'enabled' : 'disabled'
		});
		useLoginConfigStore.setState({ carbonioWebUiAppLogo: '', carbonioWebUiDarkAppLogo: '' });
		const { result } = renderHook(useLogo);
		expect(result.current).toBe(enabled ? logoBlue3Dark : logoBlue3);
	});

	it.each([false, true])('keeps an explicit domain logo with dark mode %s', (enabled) => {
		vi.spyOn(darkMode, 'useDarkMode').mockReturnValue({
			darkModeEnabled: enabled,
			darkReaderStatus: enabled ? 'enabled' : 'disabled'
		});
		useLoginConfigStore.setState({
			carbonioWebUiAppLogo: 'https://example.test/light.png',
			carbonioWebUiDarkAppLogo: 'https://example.test/dark.png'
		});
		const { result } = renderHook(useLogo);
		expect(result.current).toBe(`https://example.test/${enabled ? 'dark' : 'light'}.png`);
	});
});
