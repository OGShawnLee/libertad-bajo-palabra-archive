<script>
  export let data;
</script>

<svelte:head>
  <title> {data.article.title} </title>
</svelte:head>  

<main>
  <h1 class="mb-4.5 text-4xl font-inter font-bold"> {data.article.title} </h1>
  <time class="block mb-4.5 text-sm text-neutral-600 font-inter"> {data.article.created_at} </time>
  <p class="text-xl whitespace-pre-wrap">
    {data.article.content}
  </p>
</main>