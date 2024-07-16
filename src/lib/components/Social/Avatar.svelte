<script lang="ts">
	import { Avatar } from 'bits-ui';

	export let size: 'size-12' | 'size-24';
</script>

<Avatar.Root class="{size} rounded-xl overflow-hidden md:hidden">
	<Avatar.Image
		class="h-full w-full object-center object-cover"
		src="https://i.pinimg.com/564x/b5/24/d3/b524d348bd381ce3db9537c087034e4c.jpg"
	/>
</Avatar.Root>
