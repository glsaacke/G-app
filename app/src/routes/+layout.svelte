<script lang="ts">
	import gIcon from '#lib/assets/gIcon.png';
	import Navbar from '#lib/components/Navbar.svelte';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={gIcon} />
	<link rel="manifest" href="/manifest.webmanifest" />
	<link rel="apple-touch-icon" href="/icons/gIcon-192.png" />
	<meta name="theme-color" content="#373735" /> <!-- keep in sync with --theme-color in app.css -->

	<meta name="apple-mobile-web-app-capable" content="yes" />
</svelte:head>

<div class="app-background"></div>
<div class="layout-container">
	<Navbar />
	<div class="content-container">
		{@render children()}
	</div>
</div>

<style>
    .app-background {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: var(--background-main);
        z-index: -1;
    }
    .layout-container {
        display: flex;
		flex-direction: column;
        align-items: center;
        min-height: 100vh;
		padding: 40px 0;
		gap: 20px;
		background-color:transparent
    }

    .content-container {
        width: 84vw;
		display: flex;
        flex-direction: column;
        align-items: center;
		/* border: 2px dashed magenta; */
		gap: 20px;
    }

	@media (min-width: 900px) {
		.content-container {
			width: 50vw;
		}
	}

</style>

