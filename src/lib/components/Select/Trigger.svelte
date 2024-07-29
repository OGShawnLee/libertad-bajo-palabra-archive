<script lang="ts">
	import { Select } from "bits-ui";
	import { Icon } from "@components/Icon";

	export let attrs: Record<string, string | undefined> = {};
	export let placeholder: string;
	export let icon: IconProp;
</script>

<Select.Trigger class="input-select" {...attrs}>
	<Select.Value {placeholder} />
	<Icon.Lucide class="ml-auto text-lesser" {icon} />
</Select.Trigger>
