<script lang="ts">
  import H2 from '$lib/components/H2.svelte';
	import { Dialog, Separator } from 'bits-ui';
	import { Button } from '$lib/components/Button';

  export let title: string;
</script>

<Dialog.Portal>
  <Dialog.Overlay class="fixed inset-0 z-50 bg-milleu-light/90 dark:bg-milleu/90" />
  <Dialog.Content class="fixed-center h-full w-full z-50 p-8 bg-ground-light dark:bg-ground overflow-y-auto sm:(w-lg max-h-[calc(100vh-5rem)] border border-button-light dark:border-button)">
    <header class="flex items-center justify-between">
      <Dialog.Title asChild let:builder>
        <H2 variant="section-heading" builders={[builder]}>
          {title}
        </H2>
      </Dialog.Title>
      <!-- 
        ? WE USE THIS AS A "PLACEHOLDER" FOR THE CLOSE BUTTON IN ORDER TO BETTER CENTER THE HEADING 
        ? SINCE IT TAKES UP SPACE IN THE LAYOUT WITHOUT BEING VISIBLE
      -->
      <div class="button-square-10" aria-hidden />
    </header>
    <Separator.Root class="-mx-8 mt-8 mb-4 h-0.25 block bg-button-light dark:bg-button" />
    <slot />
    <Dialog.Close asChild let:builder>
      <div class="absolute top-8 right-8">
        <Button.Square size="10" icon="bx-x" label="Cerrar Ventana" builders={[builder]} />
      </div>
    </Dialog.Close>
  </Dialog.Content>
</Dialog.Portal>
