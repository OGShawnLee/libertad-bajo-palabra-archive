<script lang="ts">
	import { Avatar } from "bits-ui";

	export let size: "size-10" | "size-12" | "size-24";
</script>

<Avatar.Root class={size}>
	<Avatar.Image
		class="h-full w-full object-center object-cover rounded-md"
		src="https://i.pinimg.com/564x/b5/24/d3/b524d348bd381ce3db9537c087034e4c.jpg"
	/>
</Avatar.Root>
