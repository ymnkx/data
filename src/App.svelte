<script lang="ts">
  import CountDown from './comoponents/CountDown.svelte';
</script>

<main>
  <div class="stage">
    <CountDown />
  </div>
</main>

<style>
  .stage {
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 100svh;
    background-color: var(--color-background);
    padding: var(--spacing-xs);
  }
</style>
