<script lang="ts">
  import { Badge } from "@components/Badge";

  export let variant: "Article" | "Opinion";
</script>

<div class="w-full grid gap-6 animate-pulse">
  <!-- Image Skeleton -->
  <div class="bg-button-light dark:bg-button aspect-ratio-3/2 sm:rounded-md" />
  <div class="px-4 grid gap-6">
    <div class="grid gap-3">
      {#if variant === "Opinion"}
        <!-- Column Skeleton -->
        <Badge.Column asSkeleton />
      {:else}
        <!-- Categories Skeleton -->
        <Badge.Categories asSkeleton />
      {/if}
      <!-- Title Skeleton -->
      <div class="grid gap-1.5">
        <div class="h-4 bg-button-light dark:bg-button"></div>
        <div class="h-4 bg-button-light dark:bg-button"></div>
        <div class="h-4 w-1/2 bg-button-light dark:bg-button"></div>
      </div>
    </div>
    <!-- Time Skeleton -->
    <div class="icon-collection">
      <div class="icon-group">
        <div class="size-3 bg-button-light dark:bg-button"></div>
        <div class="h-3 w-16 bg-button-light dark:bg-button"></div>
      </div>
      <div class="icon-group">
        <div class="size-3 bg-button-light dark:bg-button"></div>
        <div class="h-3 w-16 bg-button-light dark:bg-button"></div>
      </div>
    </div>
  </div>
</div>