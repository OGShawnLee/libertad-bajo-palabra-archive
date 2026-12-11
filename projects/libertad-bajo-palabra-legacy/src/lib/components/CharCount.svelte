<script lang="ts">
	function isAround(value: number, min: number, max: number): boolean {
		return value >= min && value < max;
	}

	function getPercentage(amount: number, max: number) {
		return (amount / max) * 100;
	}

	export function getCharCountColour(charCount: number, min: number, max: number) {
		// chararacter count hasn't reached the minimum
		if (isAround(charCount, 0, min)) return "text-neutral-600";

		const percentage = getPercentage(charCount, max);

		// character count is between the minimum and 50%
		if (isAround(percentage, 0, 60)) return "text-green-600";

		// character count is between 50% and 80%
		if (isAround(percentage, 60, 80)) return "text-orange-600";

		// character count has reached the maximum
		return "text-red-600";
	}

	export let maxlength: number;
	export let minlength: number;
	export let charCount: number;
</script>

<div class="font-jetbrains">
	<span class="font-medium {getCharCountColour(charCount, minlength, maxlength)}">
		{charCount}
	</span>
	<span> / </span>
	<span class="font-bold"> {maxlength} </span>
</div>