<script setup lang="ts">
import { t } from '@nextcloud/l10n'
import NcCheckboxRadioSwitch from '@nextcloud/vue/components/NcCheckboxRadioSwitch'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import NcSettingsSection from '@nextcloud/vue/components/NcSettingsSection'
import { useModeSetting } from './composables/useModeSetting.ts'

const { options, mode, saving, save } = useModeSetting()
</script>

<template>
	<NcSettingsSection
		:name="t('dailyzenquote', 'Daily Zen Quote')"
		:description="t('dailyzenquote', 'Choose the content to display on the the dashboard widget.')">
		<NcCheckboxRadioSwitch
			v-for="option in options"
			:key="option.value"
			:model-value="mode"
			:value="option.value"
			:disabled="saving"
			name="dailyzenquote-mode"
			type="radio"
			@update:model-value="save(option.value)">
			{{ option.label }}
		</NcCheckboxRadioSwitch>
		<NcNoteCard type="info">
			<p>
				{{ t('dailyzenquote', 'Inspirational quotes provided by') }}
				<a href="https://zenquotes.io/" target="_blank" rel="noopener noreferrer">{{ t('dailyzenquote', 'ZenQuotes API') }}</a>.
			</p>
			<p>
				{{ t('dailyzenquote', 'Historical event data provided by') }}
				<a href="https://zenquotes.io/" target="_blank" rel="noopener noreferrer">{{ t('dailyzenquote', 'ZenQuotes API') }}</a>.
			</p>
		</NcNoteCard>
	</NcSettingsSection>
</template>
