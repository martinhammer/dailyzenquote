import { ref } from 'vue'
import axios from '@nextcloud/axios'
import { generateOcsUrl } from '@nextcloud/router'
import { loadState } from '@nextcloud/initial-state'
import { showError, showSuccess } from '@nextcloud/dialogs'
import { t } from '@nextcloud/l10n'
import type { WidgetMode } from './useWidgetContent.ts'

// Lives in a .ts file so it can carry types: Settings.vue must stay free of
// TS-only syntax until the ESLint v9 migration (see CLAUDE.md, Gotchas).
export interface ModeOption {
	value: WidgetMode
	label: string
}

export function useModeSetting() {
	const options: ModeOption[] = [
		{ value: 'quote', label: t('dailyzenquote', 'Daily Zen Quote') },
		{ value: 'events', label: t('dailyzenquote', 'On This Day - Events') },
		{ value: 'births_deaths', label: t('dailyzenquote', 'On This Day - Notable Births and Deaths') },
		{ value: 'all', label: t('dailyzenquote', 'On This Day - All') },
	]
	const mode = ref<WidgetMode>(loadState<WidgetMode>('dailyzenquote', 'mode', 'quote'))
	const saving = ref(false)

	async function save(value: WidgetMode) {
		const previous = mode.value
		mode.value = value
		saving.value = true
		try {
			const url = generateOcsUrl('apps/dailyzenquote/settings/mode')
			await axios.put(url, { mode: value }, {
				params: { format: 'json' },
				headers: { 'OCS-APIRequest': 'true' },
			})
			showSuccess(t('dailyzenquote', 'Setting saved'))
		} catch {
			mode.value = previous
			showError(t('dailyzenquote', 'Could not save setting'))
		} finally {
			saving.value = false
		}
	}

	return { options, mode, saving, save }
}
