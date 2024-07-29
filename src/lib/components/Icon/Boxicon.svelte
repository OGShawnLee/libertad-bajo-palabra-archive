<script lang="ts">
	export let icon: string;
	export let size: "medium" | "smallest" = "medium";

  const sizes = {
    medium: "text-3xl",
    smallest: "text-base",
  };
</script>

<i class="bx {icon} {sizes[size]}"></i>