<script lang="ts">
	export function isBrowser() {
		return typeof window !== 'undefined';
	}

	export function isNullish<T>(value: T | null | undefined): value is null | undefined {
		return value === null || value === undefined;
	}

	export function isNumber<T>(num: T | number): num is number {
		return typeof num === 'number';
	}

	export function handleExpandableArea(element: HTMLTextAreaElement) {
		const scrollPosition = window.scrollY;

		element.style.height = 'auto';
		element.style.height = element.scrollHeight + 2 + 'px';

		window.scrollTo(0, scrollPosition);
	}

	function isAround(value: number, min: number, max: number): boolean {
		return value >= min && value <= max;
	}

	function getPercentage(amount: number, max: number) {
		return (amount / max) * 100;
	}

	export function getCharCountColour(charCount: number, min: number, max: number) {
		// chararacter count hasn't reached the minimum
		if (isAround(charCount, 0, min)) return 'text-neutral-800';

		const percentage = getPercentage(charCount, max);

		// character count is between the minimum and 50%
		if (isAround(percentage, 0, 75)) return 'text-green-800';

		// character count is between 50% and 80%
		if (isAround(percentage, 75, 95)) return 'text-orange-800';

		// character count has reached the maximum
		return 'text-red-800';
	}

	export let maxlength: number;
	export let minlength: number;
	export let charCount: number;
</script>

<div class="font-roboto">
	<span class="font-medium {getCharCountColour(charCount, minlength, maxlength)}">
		{charCount}
	</span>
	<span> / </span>
	<span class="font-bold"> {maxlength} </span>
</div>
