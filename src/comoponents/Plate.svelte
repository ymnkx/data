<script>
  let { children, type = 'default' } = $props();
</script>

<div class="plate">
  <div class="inner" class:black={type === 'black'}>
    {@render children()}
  </div>
</div>

<style>
  .plate {
    width: 100%;
    height: 100%;
    padding: var(--plate-spacing);
  }

  .inner {
    width: 100%;
    height: 100%;
    background-color: var(--color-surface);
    border-radius: var(--plate-radius);
    padding: 0 calc(var(--plate-radius) * 0.75);
    min-height: calc(2 * var(--plate-radius));
  }

  .inner.black {
    background-color: #444;
    color: #fff;
  }
</style>
