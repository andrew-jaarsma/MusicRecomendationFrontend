<script>
    import { redirect } from "@sveltejs/kit"
    throw redirect(308, '/login')
</script>