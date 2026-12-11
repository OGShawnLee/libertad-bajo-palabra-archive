<script lang="ts">
	export let icon: string;
	export let size: "medium" | "small" | "smallest" = "medium";

	const sizes = {
		medium: "text-3xl",
		small: "text-2xl",
		smallest: "text-base"
	};
</script>

<i class="bx {icon} {sizes[size]}"></i>
