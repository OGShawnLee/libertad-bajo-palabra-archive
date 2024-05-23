<script lang="ts">
  export let variant: 'sign-in' | 'sign-up' = 'sign-up';
</script>

<div class="flex flex-col items-center gap-3">
  <button type="submit" class="button-black">
    {variant == 'sign-in' ? 'Iniciar Sesión' : 'Crear Cuenta'}
  </button>
  <a 
    class="px-3 py-1.25 w-fit text-sm text-neutral-600 rounded-md" 
    href="/auth/{variant == 'sign-in' ? 'sign-up' : 'sign-in'}"
  >
    {variant == 'sign-in' ? '¿No tiene una cuenta?' : '¿Ya tiene una cuenta?'}
  </a>
</div>