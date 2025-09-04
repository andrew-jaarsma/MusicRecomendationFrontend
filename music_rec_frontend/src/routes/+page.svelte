<script>
    import { onMount } from 'svelte'
    import { goto } from '$app/navigation'

    onMount(() => { goto('/login', { replaceState: true }) })
</script>