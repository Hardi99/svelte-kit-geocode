<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { MAP_STYLE_URL } from '$lib/map/style';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<!-- Fetch the map style while the map library is still downloading -->
	<link rel="preload" as="fetch" href={MAP_STYLE_URL} crossorigin="anonymous" />
	<title>Géocode — Address Intelligence</title>
	<meta name="description" content="French address geocoding & territory intelligence" />
</svelte:head>

{@render children()}
